function FormField({ id, label, error, ...inputProps }) {
  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label fw-semibold">
        {label}
      </label>
      <input
        id={id}
        className={`form-control form-control-lg${error ? ' is-invalid' : ''}`}
        {...inputProps}
      />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  )
}

export default FormField
