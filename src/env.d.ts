interface ImportMetaEnv {
  /** Lead-form POST target (FormSubmit AJAX URL, Web3Forms, Formspree or own API). */
  readonly PUBLIC_FORM_ENDPOINT?: string;
  /** Optional key sent as hidden field `access_key` (Web3Forms). */
  readonly PUBLIC_FORM_ACCESS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
