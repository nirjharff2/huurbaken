/**
 * Form-backend specifics for the lead form. The form itself only knows the fixed payload
 * (property_type, location, units, …); everything a provider needs on top lives here.
 */
export type ProviderId = 'formsubmit' | 'web3forms' | 'generic' | 'none';

export interface ProviderConfig {
  id: ProviderId;
  /** URL used by fetch(); empty when no endpoint is configured. */
  endpoint: string;
  /** `action` for the no-JS form post; undefined when no endpoint is configured. */
  action: string | undefined;
  /** Name of the honeypot input the provider recognises. */
  honeypot: string;
  /** Extra hidden inputs. */
  hidden: ReadonlyArray<{ name: string; value: string }>;
}

export interface ProviderInput {
  endpoint: string | undefined;
  accessKey: string | undefined;
  /** Subject of the notification e-mail. */
  subject: string;
  /** Absolute thank-you URL for the provider's own redirect (no-JS post). */
  thanksUrl: string;
}

export function resolveProvider({ endpoint, accessKey, subject, thanksUrl }: ProviderInput): ProviderConfig {
  const url = (endpoint ?? '').trim();
  let host = '';
  try {
    host = url ? new URL(url).hostname.toLowerCase() : '';
  } catch {
    host = '';
  }
  if (!host) {
    return { id: 'none', endpoint: '', action: undefined, honeypot: 'website', hidden: [] };
  }

  if (host === 'formsubmit.co') {
    return {
      id: 'formsubmit',
      endpoint: url,
      // The AJAX URL answers JSON only; a plain form post needs the regular URL.
      action: url.replace(/\/ajax\//, '/'),
      honeypot: '_honey',
      hidden: [
        { name: '_subject', value: subject },
        { name: '_template', value: 'table' },
        { name: '_captcha', value: 'false' },
        { name: '_next', value: thanksUrl },
      ],
    };
  }

  if (host === 'api.web3forms.com') {
    return {
      id: 'web3forms',
      endpoint: url,
      action: url,
      honeypot: 'botcheck',
      hidden: [
        { name: 'access_key', value: (accessKey ?? '').trim() },
        { name: 'subject', value: subject },
        { name: 'from_name', value: 'Huurbaken website' },
        { name: 'redirect', value: thanksUrl },
      ],
    };
  }

  const key = (accessKey ?? '').trim();
  return {
    id: 'generic',
    endpoint: url,
    action: url,
    honeypot: 'website',
    hidden: [
      ...(key ? [{ name: 'access_key', value: key }] : []),
      { name: 'subject', value: subject },
      { name: 'redirect', value: thanksUrl },
    ],
  };
}
