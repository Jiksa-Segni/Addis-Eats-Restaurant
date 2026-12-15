/** Accessible form field: label, control, error text and aria wiring. */
export function Field({ id, label, hint, error, children, wide = false, htmlFor }) {
  const controlId = htmlFor ?? id;
  return (
    <div className={`field${wide ? ' field--wide' : ''}`}>
      <label className="field__label" htmlFor={controlId}>
        {label}
        {hint ? <span className="field__hint">{hint}</span> : null}
      </label>
      {children({ id: controlId, invalid: Boolean(error), describedBy: error ? `${controlId}-error` : undefined })}
      {error ? (
        <span className="field__error" id={`${controlId}-error`} role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}
