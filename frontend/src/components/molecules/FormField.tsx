type FormFieldProps = {
  id: string
  label: string
  type?: string
  value: string
  onChange: (value: string) => void
  error?: string
}

function FormField({ id, label, type = 'text', value, onChange, error }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded border border-slate-700 bg-slate-800 p-2 max-w-sm"
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  )
}

export default FormField