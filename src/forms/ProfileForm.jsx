// ══════════════════════════════════════
// Profile Edit Form
// Pre-filled data + real-time preview
// ══════════════════════════════════════

import { useState, useEffect } from 'react'
import FormField from '../components/FormField'
import SubmitBtn from '../components/SubmitBtn'

const INITIAL_PROFILE = {
  name:     'Josheel Bharat',
  email:    'jbofficials17@gmail.com',
  phone:    '+91 98765 43210',
  location: 'Tezpur, Assam',
  role:     'Full Stack Developer',
  cgpa:     '6.93',
  bio:      'B.Tech CSE graduate from Tezpur University. Currently interning at NIELIT Tezpur. Building full stack web applications with React and Node.js.',
  github:   'josheelbharat',
  linkedin: 'josheelbharat',
  website:  '',
  theme:    'green',
}

const THEMES = [
  { value:'green',  label:'Green',  color:'#1D9E75' },
  { value:'blue',   label:'Blue',   color:'#185FA5' },
  { value:'purple', label:'Purple', color:'#534AB7' },
  { value:'amber',  label:'Amber',  color:'#BA7517' },
]

function ProfileForm() {
  const [form,    setForm   ] = useState(INITIAL_PROFILE)
  const [saved,   setSaved  ] = useState(INITIAL_PROFILE)
  const [loading, setLoading] = useState(false)
  const [dirty,   setDirty  ] = useState(false)
  const [toast,   setToast  ] = useState(null)

  // Track if form has unsaved changes
  useEffect(() => {
    setDirty(JSON.stringify(form) !== JSON.stringify(saved))
  }, [form, saved])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setSaved({ ...form })
    setDirty(false)
    setLoading(false)
    showToast('✅ Profile saved successfully!')
  }

  function handleReset() {
    setForm({ ...saved })
    setDirty(false)
  }

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const themeColor = THEMES.find(t => t.value === form.theme)?.color || '#1D9E75'
  const initials   = form.name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()

  return (
    <div style={styles.wrap}>

      {/* LIVE PREVIEW CARD */}
      <div style={{ ...styles.preview, borderTop:`4px solid ${themeColor}` }}>
        <div style={{ textAlign:'center', marginBottom:'20px' }}>
          <div style={{ ...styles.previewAvatar, background:`linear-gradient(135deg,${themeColor},${themeColor}99)` }}>
            {initials}
          </div>
          <h3 style={{ fontSize:'18px', fontWeight:'800', marginTop:'12px' }}>{form.name || 'Your Name'}</h3>
          <p style={{ fontSize:'13px', color:'#6B7280' }}>{form.role || 'Your Role'}</p>
          <p style={{ fontSize:'12px', color:'#6B7280' }}>📍 {form.location}</p>
        </div>

        <p style={{ fontSize:'13px', color:'#6B7280', lineHeight:'1.7', marginBottom:'16px' }}>
          {form.bio || 'Your bio will appear here...'}
        </p>

        <div style={{ display:'flex', flexDirection:'column', gap:'8px', fontSize:'13px' }}>
          {form.email    && <p>📧 {form.email}</p>}
          {form.phone    && <p>📱 {form.phone}</p>}
          {form.github   && <p style={{ color:themeColor }}>⌥ github.com/{form.github}</p>}
          {form.linkedin && <p style={{ color:themeColor }}>in linkedin.com/in/{form.linkedin}</p>}
          {form.website  && <p style={{ color:themeColor }}>🌐 {form.website}</p>}
        </div>

        <div style={{ marginTop:'16px', padding:'10px', background:'#F8FAFC', borderRadius:'8px', textAlign:'center' }}>
          <p style={{ fontSize:'11px', color:'#6B7280', marginBottom:'4px' }}>CGPA</p>
          <p style={{ fontSize:'22px', fontWeight:'800', color:themeColor }}>{form.cgpa}</p>
        </div>

        <div style={{ marginTop:'12px', display:'flex', gap:'6px', flexWrap:'wrap' }}>
          {['React','Node.js','MySQL','MongoDB'].map(s => (
            <span key={s} style={{ fontSize:'11px', fontWeight:'700', padding:'3px 10px', borderRadius:'50px', background:`${themeColor}22`, color:themeColor }}>
              {s}
            </span>
          ))}
        </div>

        {dirty && (
          <div style={styles.unsavedBanner}>
            ⚠ Unsaved changes
          </div>
        )}
      </div>

      {/* EDIT FORM */}
      <form onSubmit={handleSubmit} style={styles.form}>

        <div style={styles.formSection}>
          <h4 style={styles.sectionTitle}>Personal Info</h4>
          <FormField label="Full Name"      name="name"     value={form.name}     onChange={handleChange} placeholder="Josheel Bharat" />
          <FormField label="Email"          name="email"    type="email" value={form.email}  onChange={handleChange} placeholder="josheel@gmail.com" />
          <div style={styles.twoCol}>
            <FormField label="Phone"   name="phone"    type="tel"    value={form.phone}    onChange={handleChange} placeholder="+91 ..." />
            <FormField label="Location" name="location" value={form.location} onChange={handleChange} placeholder="City, State" />
          </div>
        </div>

        <div style={styles.formSection}>
          <h4 style={styles.sectionTitle}>Professional</h4>
          <FormField label="Current Role" name="role" value={form.role} onChange={handleChange} placeholder="Full Stack Developer" />
          <FormField label="CGPA" name="cgpa" type="number" value={form.cgpa} onChange={handleChange} min="0" max="10" step="0.01" placeholder="6.93" />
          <FormField label="Bio" name="bio" type="textarea" value={form.bio} onChange={handleChange} rows={3} placeholder="Tell us about yourself..." />
        </div>

        <div style={styles.formSection}>
          <h4 style={styles.sectionTitle}>Links</h4>
          <FormField label="GitHub Username" name="github"   value={form.github}   onChange={handleChange} placeholder="josheelbharat" hint="github.com/username" />
          <FormField label="LinkedIn Handle" name="linkedin" value={form.linkedin} onChange={handleChange} placeholder="josheelbharat" hint="linkedin.com/in/handle" />
          <FormField label="Website URL"     name="website"  value={form.website}  onChange={handleChange} placeholder="https://yoursite.com" />
        </div>

        <div style={styles.formSection}>
          <h4 style={styles.sectionTitle}>Theme Color</h4>
          <div style={{ display:'flex', gap:'10px' }}>
            {THEMES.map(t => (
              <button
                key={t.value}
                type="button"
                onClick={() => handleChange({ target:{ name:'theme', value:t.value } })}
                style={{
                  width:'36px', height:'36px',
                  borderRadius:'50%',
                  background: t.color,
                  border: form.theme === t.value ? `3px solid ${t.color}` : '3px solid transparent',
                  outline: form.theme === t.value ? `2px solid ${t.color}` : 'none',
                  outlineOffset: '2px',
                  cursor:'pointer',
                  transition:'all 0.2s',
                }}
                title={t.label}
              />
            ))}
          </div>
        </div>

        <div style={styles.formBtns}>
          <button
            type="button"
            onClick={handleReset}
            disabled={!dirty}
            style={{ ...styles.cancelBtn, opacity: dirty ? 1 : 0.5, cursor: dirty ? 'pointer' : 'not-allowed' }}
          >
            Discard Changes
          </button>
          <SubmitBtn label="Save Profile" loading={loading} disabled={!dirty} />
        </div>

      </form>

      {toast && (
        <div style={styles.toast}>{toast}</div>
      )}

    </div>
  )
}

const styles = {
  wrap:         { display:'grid', gridTemplateColumns:'300px 1fr', gap:'24px', alignItems:'start' },
  preview:      { background:'#fff', border:'1px solid #E5E7EB', borderRadius:'14px', padding:'24px', boxShadow:'0 2px 12px rgba(0,0,0,0.06)', position:'sticky', top:'20px' },
  previewAvatar:{ width:'72px', height:'72px', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'22px', fontWeight:'800', color:'#fff', margin:'0 auto' },
  unsavedBanner:{ marginTop:'12px', padding:'8px 12px', background:'#FAEEDA', color:'#BA7517', borderRadius:'8px', fontSize:'12px', fontWeight:'700', textAlign:'center' },
  form:         { display:'flex', flexDirection:'column', gap:'20px', background:'#fff', border:'1px solid #E5E7EB', borderRadius:'14px', padding:'28px', boxShadow:'0 2px 12px rgba(0,0,0,0.06)' },
  formSection:  { display:'flex', flexDirection:'column', gap:'14px', paddingBottom:'20px', borderBottom:'1px solid #E5E7EB' },
  sectionTitle: { fontSize:'14px', fontWeight:'700', color:'#6B7280', textTransform:'uppercase', letterSpacing:'0.5px' },
  twoCol:       { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' },
  formBtns:     { display:'flex', gap:'12px' },
  cancelBtn:    { flex:1, padding:'13px', background:'#F8FAFC', color:'#6B7280', border:'1px solid #E5E7EB', borderRadius:'10px', fontSize:'14px', fontWeight:'700', fontFamily:'inherit', transition:'all 0.2s' },
  toast:        { position:'fixed', bottom:'24px', left:'50%', transform:'translateX(-50%)', background:'#1A1A2E', color:'#fff', padding:'12px 24px', borderRadius:'50px', fontSize:'14px', fontWeight:'600', zIndex:300, boxShadow:'0 8px 24px rgba(0,0,0,0.3)', whiteSpace:'nowrap', animation:'fadeIn 0.3s ease' },
}

export default ProfileForm