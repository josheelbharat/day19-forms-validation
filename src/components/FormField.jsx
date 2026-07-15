// ══════════════════════════════════════
// Reusable FormField component
// Handles label, input, error, success
// ══════════════════════════════════════

function FormField({
  label,
  name,
  type       = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  success,
  required   = false,
  hint,
  children,   // for select/textarea
  rows,       // for textarea
  options,    // for select
  min, max, step,
  disabled   = false,
}) {
  const hasError   = !!error
  const hasSuccess = !!success && !hasError

  const inputStyle = {
    width:        '100%',
    padding:      '11px 14px',
    border:       `2px solid ${hasError ? '#A32D2D' : hasSuccess ? '#1D9E75' : '#E5E7EB'}`,
    borderRadius: '8px',
    fontFamily:   'inherit',
    fontSize:     '14px',
    color:        '#0D0D0D',
    background:   disabled ? '#F8FAFC' : '#fff',
    outline:      'none',
    transition:   'border-color 0.2s, box-shadow 0.2s',
    cursor:       disabled ? 'not-allowed' : 'text',
    opacity:      disabled ? 0.7 : 1,
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'5px' }}>

      {label && (
        <label style={{ fontSize:'13px', fontWeight:'600', color:'#0D0D0D', display:'flex', gap:'4px', alignItems:'center' }}>
          {label}
          {required && <span style={{ color:'#A32D2D' }}>*</span>}
        </label>
      )}

      {type === 'textarea' ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          rows={rows || 4}
          disabled={disabled}
          style={{ ...inputStyle, resize:'vertical', minHeight:'100px', cursor:'text' }}
        />
      ) : type === 'select' ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          style={{ ...inputStyle, cursor:'pointer' }}
        >
          {options?.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          style={inputStyle}
        />
      )}

      {hint && !error && !success && (
        <p style={{ fontSize:'12px', color:'#6B7280' }}>{hint}</p>
      )}
      {hasError && (
        <p style={{ fontSize:'12px', color:'#A32D2D', fontWeight:'600', animation:'fadeIn 0.2s ease' }}>
          ⚠ {error}
        </p>
      )}
      {hasSuccess && (
        <p style={{ fontSize:'12px', color:'#1D9E75', fontWeight:'600', animation:'fadeIn 0.2s ease' }}>
          ✓ {success}
        </p>
      )}

    </div>
  )
}

export default FormField