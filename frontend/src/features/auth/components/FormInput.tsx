interface FormInputProps {
  label: string
  type: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void
  placeholder: string
  disabled?: boolean
  hasError?: boolean
  errorMessage?: string
}

export const FormInput = ({
  label,
  type,
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  disabled = false,
  hasError = false,
  errorMessage,
}: FormInputProps) => {
  return (
    <div className="form-group">
      <label>{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        className={hasError ? 'error' : ''}
      />
      {errorMessage && <span className="field-error">{errorMessage}</span>}
    </div>
  )
}
