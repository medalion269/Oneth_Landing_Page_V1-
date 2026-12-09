/** Lets any "Book a demo" link reset the demo form before scrolling to it. "pilot" is the form's type on the wire (/api/apply). */
export type FormMode = "pilot";

const EVENT = "oneth:form-mode";

export function requestFormMode(mode: FormMode) {
  window.dispatchEvent(new CustomEvent<FormMode>(EVENT, { detail: mode }));
}

export function onFormModeRequest(cb: (mode: FormMode) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<FormMode>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}
