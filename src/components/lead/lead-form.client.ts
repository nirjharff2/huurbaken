/**
 * Progressive enhancement for LeadForm.astro: two-step wizard, inline validation,
 * fetch submit with timeout, spam traps and query-string prefill.
 * Vanilla TS, no dependencies; every [data-lead-form] on the page gets its own instance.
 */
const PROPERTY_TYPES = ['apartment', 'house', 'multi_unit', 'mixed_use', 'portfolio'];
const STEP_FIELDS = [
  ['property_type', 'location', 'units', 'monthly_rent'],
  ['name', 'email', 'phone', 'consent'],
] as const;
type FieldName = (typeof STEP_FIELDS)[number][number];

const SUBMIT_TIMEOUT_MS = 15_000;
/** A human cannot complete two steps within this time of first touching the form. */
const MIN_FILL_MS = 3_000;
const UNITS_MAX = 500;
const RENT_MAX = 10_000_000;

/** Fields the visitor has already used: focus inside the form, or any value away from its default. */
function isTouched(form: HTMLFormElement): boolean {
  if (form.matches(':focus-within')) return true;
  return [...form.elements].some((el) => {
    if (el instanceof HTMLInputElement) {
      if (el.type === 'hidden') return false;
      return el.type === 'radio' || el.type === 'checkbox' ? el.checked !== el.defaultChecked : el.value !== el.defaultValue;
    }
    return el instanceof HTMLTextAreaElement && el.value !== el.defaultValue;
  });
}

/** `leadFormReady` is set on init without touching the DOM; the inline guard in LeadForm.astro reads it. */
interface LeadFormRoot extends HTMLElement {
  leadFormReady?: boolean;
}

/**
 * Never leaves a half-enhanced form behind: if anything throws while wiring up or when the wizard is
 * switched on, every listener is removed and the form is handed back as the plain POST form
 * ([data-lf-fallback], see LeadForm.astro).
 */
function initLeadForm(root: LeadFormRoot): void {
  const form = root.querySelector<HTMLFormElement>('form');
  if (!form || root.leadFormReady || root.dataset.enhanced) return;
  // The inline guard already handed out the plain form and the visitor is using it: leave it alone.
  if (root.dataset.lfFallback === 'user' || ('lfFallback' in root.dataset && isTouched(form))) return;

  const wiring = new AbortController();
  const giveUp = (error: unknown) => {
    wiring.abort();
    root.leadFormReady = false;
    delete root.dataset.enhanced;
    root.dataset.lfFallback = '';
    form.noValidate = false;
    root.querySelectorAll<HTMLElement>('[data-lf-step]').forEach((step) => {
      step.removeAttribute('data-lf-inactive');
    });
    console.error('[LeadForm] could not initialise; using the plain form instead.', error);
  };
  try {
    enhance(root, form, wiring.signal, giveUp);
    root.leadFormReady = true;
    if ('lfFallback' in root.dataset) delete root.dataset.lfFallback;
  } catch (error) {
    giveUp(error);
  }
}

function enhance(
  root: HTMLElement,
  form: HTMLFormElement,
  signal: AbortSignal,
  giveUp: (error: unknown) => void,
): void {
  const messages: Record<string, string> = JSON.parse(root.dataset.messages ?? '{}');
  const endpoint = root.dataset.endpoint ?? '';
  const thanksUrl = root.dataset.thanks ?? '';
  const honeypotName = root.dataset.honeypot ?? 'website';

  const steps = [...root.querySelectorAll<HTMLElement>('[data-lf-step]')];
  const progressText = root.querySelector<HTMLElement>('[data-lf-progress-text]');
  const progressBars = [...root.querySelectorAll<HTMLElement>('[data-lf-bar]')];
  const status = root.querySelector<HTMLElement>('[data-lf-status]');
  const alertBox = root.querySelector<HTMLElement>('[data-lf-alert]');
  const submitBtn = root.querySelector<HTMLButtonElement>('[data-lf-submit]');
  const submitLabel = root.querySelector<HTMLElement>('[data-lf-submit-label]');
  const spinner = root.querySelector<HTMLElement>('[data-lf-spinner]');
  const idleLabel = submitLabel?.textContent ?? '';

  let current = 0;
  let sending = false;
  let firstInteraction = 0;
  let activated = false;

  const control = (name: string) =>
    form.querySelector<HTMLInputElement>(`[name="${name}"]`);
  const text = (name: string) => (control(name)?.value ?? '').trim();

  /** Returns the message key for an invalid field, or null when the field is fine. */
  function check(name: FieldName): string | null {
    switch (name) {
      case 'property_type':
        return form.querySelector('[name="property_type"]:checked') ? null : 'property_type';
      case 'location':
        return text('location').length >= 2 ? null : 'location';
      case 'units': {
        const raw = text('units');
        const n = Number(raw);
        return /^\d+$/.test(raw) && n >= 1 && n <= UNITS_MAX ? null : 'units';
      }
      case 'monthly_rent': {
        const el = control('monthly_rent');
        const raw = text('monthly_rent');
        if (el?.validity.badInput) return 'monthly_rent';
        if (raw === '') return null;
        const n = Number(raw);
        return /^\d+$/.test(raw) && n >= 1 && n <= RENT_MAX ? null : 'monthly_rent';
      }
      case 'name':
        return text('name').length >= 2 ? null : 'name';
      case 'email': {
        const raw = text('email');
        if (raw === '') return 'email_required';
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw) ? null : 'email_invalid';
      }
      case 'phone': {
        const raw = text('phone');
        if (raw === '') return null;
        const digits = raw.replace(/\D/g, '').length;
        return /^[+()\d\s./-]+$/.test(raw) && digits >= 8 && digits <= 15 ? null : 'phone';
      }
      case 'consent':
        return control('consent')?.checked ? null : 'consent';
    }
  }

  /** Element that carries aria-invalid: the control itself, or the radio group. */
  const invalidTarget = (name: FieldName) =>
    name === 'property_type' ? root.querySelector<HTMLElement>('[data-lf-group="property_type"]') : control(name);

  function setError(name: FieldName, key: string | null): void {
    const box = root.querySelector<HTMLElement>(`[data-lf-error="${name}"]`);
    const target = invalidTarget(name);
    if (box) {
      box.textContent = key ? (messages[key] ?? '') : '';
      box.hidden = !key;
    }
    if (key) target?.setAttribute('aria-invalid', 'true');
    else target?.removeAttribute('aria-invalid');
  }

  function validateStep(index: number, focusFirst: boolean): boolean {
    let first: FieldName | null = null;
    let firstKey = '';
    for (const name of STEP_FIELDS[index] ?? []) {
      const key = check(name);
      setError(name, key);
      if (key && !first) {
        first = name;
        firstKey = key;
      }
    }
    if (first && focusFirst) {
      if (status) status.textContent = `${messages.summary ?? ''} ${messages[firstKey] ?? ''}`.trim();
      control(first)?.focus();
    } else if (!first && status) {
      status.textContent = '';
    }
    return !first;
  }

  function showStep(index: number, moveFocus: boolean): void {
    current = index;
    if (!activated) {
      activated = true;
      root.dataset.enhanced = 'true';
      form.noValidate = true;
    }
    steps.forEach((step, i) => {
      step.toggleAttribute('data-lf-inactive', i !== index);
    });
    if (progressText) {
      const text = (messages.progress ?? '')
        .replace('{current}', String(index + 1))
        .replace('{total}', String(steps.length));
      // Variants that hide the step legend visually name the step in the progress line instead.
      const title = steps[index]?.querySelector('[data-lf-legend]')?.textContent?.trim();
      const line = 'progressTitle' in root.dataset && title ? `${text} · ${title}` : text;
      if (progressText.textContent?.trim() !== line) progressText.textContent = line;
    }
    progressBars.forEach((bar, i) => bar.toggleAttribute('data-active', i <= index));
    if (moveFocus) {
      // Focus must land on something visible: the progress line where it names the step, else the legend.
      const target =
        root.querySelector<HTMLElement>('[data-lf-step-focus]') ??
        steps[index]?.querySelector<HTMLElement>('[data-lf-legend]');
      target?.focus();
      const top = root.getBoundingClientRect().top;
      if (top < 0) root.scrollIntoView({ block: 'start' });
    }
  }

  function setBusy(busy: boolean): void {
    sending = busy;
    if (!submitBtn) return;
    submitBtn.disabled = busy;
    if (busy) submitBtn.setAttribute('aria-busy', 'true');
    else submitBtn.removeAttribute('aria-busy');
    if (spinner) spinner.hidden = !busy;
    if (submitLabel) submitLabel.textContent = busy ? (messages.sending ?? idleLabel) : idleLabel;
  }

  function showFailure(): void {
    setBusy(false);
    if (!alertBox) return;
    alertBox.hidden = false;
    alertBox.focus();
  }

  function next(): void {
    if (validateStep(0, true)) showStep(1, true);
  }

  async function send(): Promise<void> {
    if (!validateStep(0, false)) {
      showStep(0, false);
      validateStep(0, true);
      return;
    }
    if (!validateStep(1, true)) return;
    if (alertBox) alertBox.hidden = true;

    const pageUrl = control('page_url');
    if (pageUrl) pageUrl.value = window.location.href.split('#')[0] ?? '';
    const data = new FormData(form);
    const honeypot = String(data.get(honeypotName) ?? '');
    const tooFast = firstInteraction === 0 || performance.now() - firstInteraction < MIN_FILL_MS;
    if (honeypot !== '' || tooFast) {
      // Bots get the same outcome as people, but nothing is sent.
      window.location.assign(thanksUrl);
      return;
    }
    if (!endpoint) {
      console.error('[LeadForm] PUBLIC_FORM_ENDPOINT is not configured: the request cannot be sent.');
      showFailure();
      return;
    }

    setBusy(true);
    const abort = new AbortController();
    const timer = window.setTimeout(() => abort.abort(), SUBMIT_TIMEOUT_MS);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
        signal: abort.signal,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const json: unknown = await response.json().catch(() => null);
      const success = json && typeof json === 'object' && 'success' in json ? json.success : undefined;
      if (success === false || success === 'false') throw new Error('Provider reported failure');
      // Stay busy until the browser has left the page.
      window.location.assign(thanksUrl);
    } catch {
      showFailure();
    } finally {
      window.clearTimeout(timer);
    }
  }

  function prefill(): void {
    const query = new URLSearchParams(window.location.search);
    const type = query.get('type');
    if (type && PROPERTY_TYPES.includes(type)) {
      const radio = form.querySelector<HTMLInputElement>(`[name="property_type"][value="${type}"]`);
      if (radio) radio.checked = true;
    }
    const setNumber = (param: string, name: string, max: number) => {
      const raw = query.get(param);
      const el = control(name);
      if (!raw || !el || !/^\d+(\.\d+)?$/.test(raw)) return;
      const n = Math.round(Number(raw));
      if (n >= 1) el.value = String(Math.min(n, max));
    };
    setNumber('units', 'units', UNITS_MAX);
    setNumber('rent', 'monthly_rent', RENT_MAX);
    const place = query.get('location')?.trim();
    const locationEl = control('location');
    if (place && locationEl) locationEl.value = place.slice(0, 120);
  }

  // --- wire up ---------------------------------------------------------------
  // On load nothing is written to the DOM: the server markup plus the pre-paint CSS (html.js) already
  // show step 1 of the wizard. The attributes that confirm it ([data-enhanced], novalidate, the inactive
  // step) are written on the first interaction, or when the browser is idle, whichever comes first.
  /** False when the wizard could not be switched on; the form is the plain POST form again by then. */
  const activate = (): boolean => {
    if (activated || signal.aborted) return !signal.aborted;
    try {
      showStep(current, false);
    } catch (error) {
      giveUp(error);
    }
    return !signal.aborted;
  };
  prefill();
  if (!document.documentElement.classList.contains('js')) activate();
  else if ('requestIdleCallback' in window) window.requestIdleCallback(activate, { timeout: 4000 });
  else setTimeout(activate, 1500);

  const markInteraction = () => {
    activate();
    if (firstInteraction === 0) firstInteraction = performance.now();
  };
  for (const type of ['pointerdown', 'keydown', 'input', 'focusin'] as const) {
    root.addEventListener(type, markInteraction, { passive: true, signal });
  }

  root.querySelector('[data-lf-next]')?.addEventListener(
    'click',
    () => {
      if (activate()) next();
    },
    { signal },
  );
  root.querySelector('[data-lf-back]')?.addEventListener(
    'click',
    () => {
      if (activate()) showStep(0, true);
    },
    { signal },
  );

  form.addEventListener(
    'submit',
    (event) => {
      // If the wizard cannot be switched on, the browser's own submit goes ahead.
      if (!activate()) return;
      event.preventDefault();
      if (sending) return;
      if (current === 0) next();
      else void send();
    },
    { signal },
  );

  // Enter in a step-1 field means "next", also where implicit submission is unavailable.
  steps[0]?.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Enter' || !(event.target instanceof HTMLInputElement) || event.isComposing) return;
      event.preventDefault();
      next();
    },
    { signal },
  );

  // Re-validate a field once it has been left, and clear its error as soon as it is fixed.
  const allFields: readonly string[] = STEP_FIELDS.flat();
  const fieldOf = (target: EventTarget | null): FieldName | null =>
    target instanceof HTMLInputElement && allFields.includes(target.name) ? (target.name as FieldName) : null;
  form.addEventListener(
    'focusout',
    (event) => {
      const name = fieldOf(event.target);
      if (!name || name === 'property_type' || name === 'consent') return;
      const el = control(name);
      if (el && (el.value.trim() !== '' || el.getAttribute('aria-invalid') === 'true')) setError(name, check(name));
    },
    { signal },
  );
  const clearWhenFixed = (event: Event) => {
    const name = fieldOf(event.target);
    if (name && invalidTarget(name)?.getAttribute('aria-invalid') === 'true' && !check(name)) setError(name, null);
  };
  form.addEventListener('input', clearWhenFixed, { signal });
  form.addEventListener('change', clearWhenFixed, { signal });

  // Returning via the back button (bfcache) must not leave the button stuck in its busy state.
  window.addEventListener(
    'pageshow',
    (event) => {
      if (event.persisted) setBusy(false);
    },
    { signal },
  );
}

const initStart = performance.now();
document.querySelectorAll<HTMLElement>('[data-lead-form]').forEach(initLeadForm);
// Shows up in the DevTools Performance panel and in `performance.getEntriesByName('lead-form:init')`.
performance.measure('lead-form:init', { start: initStart });
