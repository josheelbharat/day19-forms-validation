function SubmitBtn({ label = 'Submit', loading = false, disabled = false, variant = 'primary' }) {
  const bg = {
    primary:   '#1D9E75',
    secondary: '#1A1A2E',
    danger:    '#A32D2D',
  }[variant] || '#1D9E75'

  return (
    <button
      type="submit"
      disabled={disabled || loading}
      style={{
        width:        '100%',
        padding:      '13px',
        background:   disabled || loading ? '#9CA3AF' : bg,
        color:        '#fff',
        border:       'none',
        borderRadius: '10px',
        fontSize:     '15px',
        fontFamily:   'inherit',
        fontWeight:   '700',
        cursor:       disabled || loading ? 'not-allowed' : 'pointer',
        transition:   'all 0.2s',
        display:      'flex',
        alignItems:   'center',
        justifyContent:'center',
        gap:          '8px',
      }}
    >
      {loading && (
        <div style={{
          width:'18px', height:'18px',
          border:'2px solid rgba(255,255,255,0.3)',
          borderTopColor:'#fff',
          borderRadius:'50%',
          animation:'spin 0.8s linear infinite',
        }} />
      )}
      {loading ? 'Submitting...' : label}
    </button>
  )
}

export default SubmitBtn