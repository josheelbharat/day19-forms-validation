// ══════════════════════════════════════
// Registration Form — full validation
// real-time + on-submit
// ══════════════════════════════════════

import { useState } from 'react'
import FormField from '../components/FormField'
import SubmitBtn from '../components/SubmitBtn'

const ROLES = [
  { value:'',          label:'-- Select a role --'        },
  { value:'developer', label:'Full Stack Developer'       },
  { value:'frontend',  label:'Frontend Developer'         },
  { value:'backend',   label:'Backend Developer'          },
  { value:'designer',  label:'UI/UX Designer'             },
  { value:'student',   label:'Student'                    },
]

const SKILLS = ['React', 'Node.js', 'MySQL', 'MongoDB', 'TypeScript', 'Python', 'Docker', 'AWS']

const INITIAL = {
  firstName: '', lastName: '', email: '',
  phone: '', password: '', confirm: '',
  role: '', bio: '', skills: [],
  agree: false,
}

// ── VALIDATORS ────────────────────────
const VALIDATORS = {
  firstName: v => !v.trim() ? 'First name is required' : v.trim().length < 2 ? 'Min 2 characters' : '',
  lastName:  v => !v.trim() ? 'Last name is required'  : '',
  email:     v => !v ? 'Email is required' : !/\S+@\S+\.\S+/.test(v) ? 'Enter a valid email' : '',
  phone:     v => v && !/^\+?[\d\s-]{10,}$/.test(v) ? 'Enter a valid phone number' : '',
  password:  v => !v ? 'Password is required'
    : v.length < 8             ? 'Min 8 characters'
    : !/[A-Z]/.test(v)         ? 'Need at least one uppercase letter'
    : !/[0-9]/.test(v)         ? 'Need at least one number'
    : '',
  confirm:   (v, form) => !v ? 'Please confirm password' : v !== form.password ? 'Passwords do not match' : '',
  role:      v => !v ? 'Please select a role' : '',
  bio:       v => v.length > 200 ? 'Max 200 characters' : '',
  agree:     v => !v ? 'You must agree to the terms' : '',
}

function validateField(name, value, form) {
  const fn = VALIDATORS[name]
  if (!fn) return ''
  return name === 'confirm' ? fn(value, form) : fn(value)
}

// ── PASSWORD STRENGTH ─────────────────
function PasswordStrength({ password }) {
  const checks = [
    { label:'8+ characters',    pass: password.length >= 8     },
    { label:'Uppercase letter', pass: /[A-Z]/.test(password)   },
    { label:'Number',           pass: /[0-9]/.test(password)   },
    { label:'Special char',     pass: /[^A-Za-z0-9]/.test(password) },
  ]
  const score  = checks.filter(c => c.pass).length
  const colors = ['#E5E7EB','#A32D2D','#BA7517','#1D9E75','#1D9E75']
  const labels = ['','Weak','Fair','Good','Strong']

  if (!password) return null

  return (
    <div style={{ marginTop:'6px' }}>
      <div style={{ display:'flex', gap:'4px', marginBottom:'4px' }}>
        {[1,2,3,4].map(i => (
          <div key={i} style={{ flex:1, height:'4px', borderRadius:'2px', background: i <= score ? colors[score] : '#E5E7EB', transition:'background 0.3s' }} />
        ))}
      </div>
      <p style={{ fontSize:'12px', color: colors[score], fontWeight:'600' }}>
        {labels[score]}
      </p>
      <div style={{ display:'flex', flexWrap:'wrap', gap:'6px', marginTop:'6px' }}>
        {checks.map(c => (
          <span key={c.label} style={{ fontSize:'11px', color: c.pass ? '#1D9E75' : '#9CA3AF', display:'flex', alignItems:'center', gap:'3px' }}>
            {c.pass ? '✓' : '○'} {c.label}
          </span>
        ))}
      </div>
    </div>
  )
}

function RegisterForm() {
  const [form,     setForm    ] = useState(INITIAL)
  const [errors,   setErrors  ] = useState({})
  const [touched,  setTouched ] = useState({})
  const [loading,  setLoading ] = useState(false)
  const [success,  setSuccess ] = useState(false)
  const [showPwd,  setShowPwd ] = useState(false)
  const [showConf, setShowConf] = useState(false)

  // Real-time validation on change
  function handleChange(e) {
    const { name, value, type, checked } = e.target
    const newVal = type === 'checkbox' ? checked : value
    const newForm = { ...form, [name]: newVal }
    setForm(newForm)

    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name, newVal, newForm) }))
    }
  }

  // Validate on blur (when user leaves a field)
  function handleBlur(e) {
    const { name, value, type, checked } = e.target
    const val = type === 'checkbox' ? checked : value
    setTouched(prev => ({ ...prev, [name]: true }))
    setErrors(prev => ({ ...prev, [name]: validateField(name, val, form) }))
  }

  function toggleSkill(skill) {
    setForm(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    // Validate all fields
    const allTouched = Object.keys(INITIAL).reduce((acc, k) => ({ ...acc, [k]: true }), {})
    setTouched(allTouched)
    const allErrors = Object.keys(INITIAL).reduce((acc, name) => {
      const err = validateField(name, form[name], form)
      if (err) acc[name] = err
      return acc
    }, {})
    if (Object.keys(allErrors).length) { setErrors(allErrors); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 2000))
    setLoading(false)
    setSuccess(true)
  }

  if (success) {
    return (
      <div style={styles.successBox}>
        <div style={{ fontSize:'48px', marginBottom:'12px' }}>🎉</div>
        <h3 style={{ fontSize:'22px', fontWeight:'800', marginBottom:'8px' }}>Account Created!</h3>
        <p style={{ fontSize:'14px', color:'#6B7280', marginBottom:'20px' }}>
          Welcome, {form.firstName} {form.lastName}
        </p>
        <pre style={styles.successData}>{JSON.stringify({
          name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          role: form.role,
          skills: form.skills,
        }, null, 2)}</pre>
        <button style={styles.resetBtn} onClick={() => { setSuccess(false); setForm(INITIAL); setErrors({}); setTouched({}) }}>
          Register Another
        </button>
      </div>
    )
  }

  const bioLen = form.bio.length

  return (
    <form onSubmit={handleSubmit} noValidate style={styles.form}>

      {/* Name row */}
      <div style={styles.twoCol}>
        <FormField label="First Name" name="firstName" value={form.firstName}
          onChange={handleChange} onBlur={handleBlur} placeholder="Josheel"
          error={touched.firstName && errors.firstName}
          success={touched.firstName && !errors.firstName && form.firstName ? 'Looks good' : ''}
          required />
        <FormField label="Last Name" name="lastName" value={form.lastName}
          onChange={handleChange} onBlur={handleBlur} placeholder="Bharat"
          error={touched.lastName && errors.lastName}
          success={touched.lastName && !errors.lastName && form.lastName ? 'Looks good' : ''}
          required />
      </div>

      {/* Email + Phone */}
      <div style={styles.twoCol}>
        <FormField label="Email" name="email" type="email" value={form.email}
          onChange={handleChange} onBlur={handleBlur} placeholder="josheel@gmail.com"
          error={touched.email && errors.email}
          success={touched.email && !errors.email && form.email ? 'Valid email' : ''}
          required />
        <FormField label="Phone (optional)" name="phone" type="tel" value={form.phone}
          onChange={handleChange} onBlur={handleBlur} placeholder="+91 98765 43210"
          error={touched.phone && errors.phone}
          hint="Include country code" />
      </div>

      {/* Password */}
      <div style={{ position:'relative' }}>
        <FormField label="Password" name="password" type={showPwd ? 'text' : 'password'}
          value={form.password} onChange={handleChange} onBlur={handleBlur}
          placeholder="Min 8 chars, 1 uppercase, 1 number"
          error={touched.password && errors.password} required />
        <button type="button" onClick={() => setShowPwd(p => !p)} style={styles.eyeBtn}>
          {showPwd ? '🙈' : '👁'}
        </button>
        <PasswordStrength password={form.password} />
      </div>

      {/* Confirm password */}
      <div style={{ position:'relative' }}>
        <FormField label="Confirm Password" name="confirm" type={showConf ? 'text' : 'password'}
          value={form.confirm} onChange={handleChange} onBlur={handleBlur}
          placeholder="Re-enter your password"
          error={touched.confirm && errors.confirm}
          success={touched.confirm && !errors.confirm && form.confirm ? 'Passwords match' : ''}
          required />
        <button type="button" onClick={() => setShowConf(p => !p)} style={styles.eyeBtn}>
          {showConf ? '🙈' : '👁'}
        </button>
      </div>

      {/* Role */}
      <FormField label="Your Role" name="role" type="select" value={form.role}
        onChange={handleChange} onBlur={handleBlur} options={ROLES}
        error={touched.role && errors.role} required />

      {/* Skills */}
      <div>
        <label style={{ fontSize:'13px', fontWeight:'600', display:'block', marginBottom:'8px' }}>
          Skills <span style={{ color:'#6B7280', fontWeight:'400' }}>(select all that apply)</span>
        </label>
        <div style={styles.skillsGrid}>
          {SKILLS.map(skill => {
            const selected = form.skills.includes(skill)
            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                style={{
                  ...styles.skillBtn,
                  background:   selected ? '#1D9E75' : '#F8FAFC',
                  color:        selected ? '#fff'    : '#6B7280',
                  borderColor:  selected ? '#1D9E75' : '#E5E7EB',
                }}
              >
                {selected ? '✓ ' : ''}{skill}
              </button>
            )
          })}
        </div>
      </div>

      {/* Bio */}
      <div>
        <FormField label="Bio (optional)" name="bio" type="textarea"
          value={form.bio} onChange={handleChange} onBlur={handleBlur}
          placeholder="Tell us about yourself..."
          error={touched.bio && errors.bio}
          hint={`${bioLen}/200 characters`} rows={3} />
        <div style={{ height:'3px', background:'#E5E7EB', borderRadius:'2px', marginTop:'6px', overflow:'hidden' }}>
          <div style={{ height:'100%', width:`${(bioLen/200)*100}%`, background: bioLen > 180 ? '#A32D2D' : '#1D9E75', transition:'width 0.2s, background 0.2s' }} />
        </div>
      </div>

      {/* Terms */}
      <div>
        <label style={styles.checkLabel}>
          <input type="checkbox" name="agree" checked={form.agree}
            onChange={handleChange} onBlur={handleBlur}
            style={{ accentColor:'#1D9E75', width:'16px', height:'16px' }} />
          <span style={{ fontSize:'13px' }}>
            I agree to the <span style={{ color:'#1D9E75', fontWeight:'600' }}>Terms of Service</span> and <span style={{ color:'#1D9E75', fontWeight:'600' }}>Privacy Policy</span>
          </span>
        </label>
        {touched.agree && errors.agree && (
          <p style={{ fontSize:'12px', color:'#A32D2D', fontWeight:'600', marginTop:'4px' }}>⚠ {errors.agree}</p>
        )}
      </div>

      <SubmitBtn label="Create Account" loading={loading} />

    </form>
  )
}

const styles = {
  form:       { display:'flex', flexDirection:'column', gap:'18px', background:'#fff', border:'1px solid #E5E7EB', borderRadius:'14px', padding:'32px', boxShadow:'0 2px 12px rgba(0,0,0,0.06)' },
  twoCol:     { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' },
  eyeBtn:     { position:'absolute', right:'12px', top:'34px', background:'none', border:'none', fontSize:'16px', cursor:'pointer', padding:'4px' },
  skillsGrid: { display:'flex', flexWrap:'wrap', gap:'8px' },
  skillBtn:   { padding:'6px 14px', border:'1px solid', borderRadius:'50px', fontSize:'12px', fontWeight:'600', cursor:'pointer', fontFamily:'inherit', transition:'all 0.2s' },
  checkLabel: { display:'flex', alignItems:'flex-start', gap:'10px', cursor:'pointer' },
  successBox: { textAlign:'center', padding:'40px', background:'#fff', borderRadius:'14px', border:'1px solid #E5E7EB' },
  successData:{ background:'#1E1E2E', color:'#A6E3A1', padding:'16px', borderRadius:'8px', fontSize:'12px', textAlign:'left', fontFamily:'Fira Code,monospace', marginBottom:'16px' },
  resetBtn:   { padding:'10px 24px', background:'#1D9E75', color:'#fff', border:'none', borderRadius:'8px', fontSize:'14px', fontWeight:'700', cursor:'pointer', fontFamily:'inherit' },
}

export default RegisterForm