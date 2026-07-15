// ══════════════════════════════════════
// Login Form — simplest controlled form
// ══════════════════════════════════════

import { useState } from 'react'
import FormField  from '../components/FormField'
import SubmitBtn  from '../components/SubmitBtn'
import CodeBlock  from '../components/CodeBlock'

function LoginForm() {
  const [form,    setForm   ] = useState({ email:'', password:'' })
  const [errors,  setErrors ] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [showPwd, setShowPwd] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function validate() {
    const errs = {}
    if (!form.email)                         errs.email    = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.password)                      errs.password = 'Password is required'
    else if (form.password.length < 6)       errs.password = 'Min 6 characters'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500)) // simulate API
    setLoading(false)
    setSuccess(true)
  }

  if (success) {
    return (
      <div style={styles.successBox}>
        <div style={{ fontSize:'40px', marginBottom:'12px' }}>✅</div>
        <h4 style={{ fontSize:'18px', fontWeight:'700', marginBottom:'8px' }}>Logged In!</h4>
        <p style={{ fontSize:'13px', color:'#6B7280', marginBottom:'16px' }}>
          Email: {form.email}
        </p>
        <button style={styles.resetBtn} onClick={() => { setSuccess(false); setForm({ email:'', password:'' }) }}>
          Log Out
        </button>
      </div>
    )
  }

  return (
    <div style={styles.formWrap}>
      <CodeBlock label="Controlled input pattern" code={`const [form, setForm] = useState({ email:'', password:'' })

function handleChange(e) {
  const { name, value } = e.target
  setForm(prev => ({ ...prev, [name]: value }))
}

// Every input uses the same handler:
// <input name="email" value={form.email} onChange={handleChange} />`} />

      <form onSubmit={handleSubmit} noValidate style={styles.form}>
        <FormField
          label="Email Address"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="josheel@example.com"
          error={errors.email}
          success={form.email && !errors.email ? 'Looks good' : ''}
          required
        />

        <div style={{ position:'relative' }}>
          <FormField
            label="Password"
            name="password"
            type={showPwd ? 'text' : 'password'}
            value={form.password}
            onChange={handleChange}
            placeholder="Min 6 characters"
            error={errors.password}
            required
          />
          <button
            type="button"
            onClick={() => setShowPwd(p => !p)}
            style={styles.eyeBtn}
          >
            {showPwd ? '🙈' : '👁'}
          </button>
        </div>

        <div style={styles.livePreview}>
          <span style={styles.previewLabel}>Live state:</span>
          <code style={styles.previewCode}>
            {JSON.stringify({ ...form, password: '•'.repeat(form.password.length) })}
          </code>
        </div>

        <SubmitBtn label="Log In" loading={loading} />

        <p style={{ textAlign:'center', fontSize:'13px', color:'#6B7280', marginTop:'8px' }}>
          Demo credentials: any email + 6+ char password
        </p>
      </form>
    </div>
  )
}

const styles = {
  formWrap:    { display:'flex', flexDirection:'column', gap:'16px' },
  form:        { display:'flex', flexDirection:'column', gap:'16px', background:'#fff', border:'1px solid #E5E7EB', borderRadius:'14px', padding:'28px', boxShadow:'0 2px 12px rgba(0,0,0,0.06)' },
  eyeBtn:      { position:'absolute', right:'12px', top:'34px', background:'none', border:'none', fontSize:'16px', cursor:'pointer', padding:'4px' },
  livePreview: { background:'#1E1E2E', borderRadius:'8px', padding:'12px', display:'flex', flexDirection:'column', gap:'4px' },
  previewLabel:{ fontSize:'11px', color:'rgba(255,255,255,0.4)', fontFamily:'Fira Code,monospace' },
  previewCode: { fontSize:'11px', color:'#A6E3A1', fontFamily:'Fira Code,monospace', wordBreak:'break-all' },
  successBox:  { textAlign:'center', padding:'40px', background:'#fff', borderRadius:'14px', border:'1px solid #E5E7EB' },
  resetBtn:    { padding:'10px 24px', background:'#1D9E75', color:'#fff', border:'none', borderRadius:'8px', fontSize:'14px', fontWeight:'700', cursor:'pointer', fontFamily:'inherit' },
}

export default LoginForm