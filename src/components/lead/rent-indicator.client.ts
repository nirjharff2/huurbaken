/**
 * Live calculation for RentIndicator.astro. The server already rendered the default result;
 * this keeps number field, slider, result and CTA link in sync.
 */
import { indicativeValue } from './rent-indicator';

function initRentIndicator(root: HTMLElement): void {
  const rentInput = root.querySelector<HTMLInputElement>('[data-ri-rent]');
  const slider = root.querySelector<HTMLInputElement>('[data-ri-slider]');
  const unitsInput = root.querySelector<HTMLInputElement>('[data-ri-units]');
  const cta = root.querySelector<HTMLAnchorElement>('[data-ri-cta]');
  if (!rentInput || !slider || !unitsInput || !cta) return;

  // Created on first use: on a normal load nothing is rendered, the server already did that.
  let money: Intl.NumberFormat | undefined;
  const offerUrl = (cta.getAttribute('href') ?? '').split('?')[0] ?? '';
  const out = (key: string) => root.querySelector<HTMLElement>(`[data-ri-out="${key}"]`);
  const perHomeRow = root.querySelector<HTMLElement>('[data-ri-per-home]');

  /** Parsed and clamped to the field's own min/max; falls back to its default while the field is empty. */
  function read(input: HTMLInputElement): number {
    const n = Math.round(Number(input.value));
    const valid = input.value.trim() !== '' && Number.isFinite(n);
    return Math.min(Math.max(valid ? n : Number(input.defaultValue), Number(input.min)), Number(input.max));
  }

  function render(): void {
    const rent = read(rentInput!);
    const units = read(unitsInput!);
    const result = indicativeValue(rent, units);
    money ??= new Intl.NumberFormat(root.dataset.locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
    const format = money;
    const set = (key: string, value: number) => {
      const el = out(key);
      if (el) el.textContent = format.format(value);
    };
    set('annual', result.annual);
    set('low', result.low);
    set('high', result.high);
    set('home-low', result.perHomeLow);
    set('home-high', result.perHomeHigh);
    if (perHomeRow) perHomeRow.hidden = units < 2;
    cta!.href = `${offerUrl}?units=${units}&rent=${rent}`;
  }

  rentInput.addEventListener('input', () => {
    slider.value = String(read(rentInput));
    render();
  });
  slider.addEventListener('input', () => {
    rentInput.value = slider.value;
    render();
  });
  unitsInput.addEventListener('input', render);
  // Leaving a field writes the clamped value back, so what is shown is what was calculated.
  for (const input of [rentInput, unitsInput]) {
    input.addEventListener('change', () => {
      input.value = String(read(input));
      render();
    });
  }

  // Browsers may restore earlier input on reload or back navigation; only then is there anything to
  // update on load. Otherwise the server-rendered result stands and the DOM is left untouched.
  const restored = [rentInput, slider, unitsInput].some((input) => input.value !== input.defaultValue);
  if (restored) {
    slider.value = String(read(rentInput));
    render();
  }
}

document.querySelectorAll<HTMLElement>('[data-rent-indicator]').forEach(initRentIndicator);
