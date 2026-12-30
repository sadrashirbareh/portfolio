type FormFieldProps = {
  id: string
  label: string
  type?: string
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
}

function FormField({ id, label, type = 'text', value, onChange, error, placeholder }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1 placeholder:text-slate-500">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="rounded border border-slate-700 bg-slate-800 p-2 max-w-sm"
      />
      <p className="min-h-5 text-sm text-red-400" aria-live="polite">
        {error}
      </p>
    </div>
  )
}

export default FormField