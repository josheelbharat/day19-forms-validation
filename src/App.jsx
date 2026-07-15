// ══════════════════════════════════════
// Day 19 — Forms & Controlled Components
// ══════════════════════════════════════

import { useState }  from 'react'
import CodeBlock     from './components/CodeBlock'
import LoginForm     from './forms/LoginForm'
import RegisterForm  from './forms/RegisterForm'
import ProfileForm   from './forms/ProfileForm'
import SearchForm    from './forms/SearchForm'

function Section({ tag, title, sub, dark = false, children }) {
  return (
    <section style={{ padding:'60px', background: dark ? '#1A1A2E' : '#F8FAFC' }}>
      <div style={{ maxWidth:'960px', margin:'0 auto' }}>
        {tag && <p style={{ fontSize:'12px', fontWeight:'700', color:'#1D9E75', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'6px' }}>{tag}</p>}
        <h2 style={{ fontSize:'26px', fontWeight:'800', color: dark ? '#fff' : '#0D0D0D', marginBottom: sub ? '8px' : '28px' }}>{title}</h2>
        {sub && <p style={{ fontSize:'14px', color: dark ? 'rgba(255,255,255,0.5)' : '#6B7280', marginBottom:'28px' }}>{sub}</p>}
        {children}
      </div>
    </section>
  )
}

function TabSection({ tabs }) {
  const [active, setActive] = useState(0)
  return (
    <div>
      <div style={{ display:'flex', gap:'8px', marginBottom:'24px', flexWrap:'wrap' }}>
        {tabs.map((t, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              padding:'9px 20px',
              background:  active === i ? '#1D9E75' : '#fff',
              color:       active === i ? '#fff'    : '#6B7280',
              border:      active === i ? '1px solid #1D9E75' : '1px solid #E5E7EB',
              borderRadius:'8px',
              fontSize:    '14px',
              fontWeight:  '600',
              cursor:      'pointer',
              fontFamily:  'inherit',
              transition:  'all 0.2s',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs[active].content}
    </div>
  )
}

function App() {
  return (
    <div style={{ minHeight:'100vh' }}>

      {/* HERO */}
      <header style={{ background:'linear-gradient(135deg,#1A1A2E,#0D2818)', padding:'60px 40px', textAlign:'center' }}>
        <p style={{ fontSize:'12px', fontWeight:'700', color:'#1D9E75', textTransform:'uppercase', letterSpacing:'2px', marginBottom:'12px' }}>
          Phase 3 · Day 19 · React.js
        </p>
        <h1 style={{ fontSize:'40px', fontWeight:'800', color:'#fff', marginBottom:'12px' }}>
          Forms & Controlled Components
        </h1>
        <p style={{ fontSize:'15px', color:'rgba(255,255,255,0.6)', maxWidth:'600px', margin:'0 auto' }}>
          Controlled inputs · Real-time validation · Password strength · Profile editor · Job search
        </p>
      </header>

      {/* CONCEPT */}
      <Section tag="Core concept" title="Controlled vs Uncontrolled Components">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'20px', marginBottom:'24px' }}>
          <div style={{ background:'#FCEBEB', border:'1px solid rgba(163,45,45,0.2)', borderRadius:'12px', padding:'20px' }}>
            <h4 style={{ fontSize:'14px', fontWeight:'700', color:'#A32D2D', marginBottom:'12px' }}>❌ Uncontrolled</h4>
            <CodeBlock code={`// DOM manages the value
// You read it with ref when needed
const inputRef = useRef();

function handleSubmit() {
  console.log(inputRef.current.value);
}

<input ref={inputRef} />`} />
            <p style={{ fontSize:'12px', color:'#6B7280', marginTop:'8px' }}>Hard to validate in real-time. Can't control the value programmatically.</p>
          </div>
          <div style={{ background:'#E1F5EE', border:'1px solid rgba(29,158,117,0.2)', borderRadius:'12px', padding:'20px' }}>
            <h4 style={{ fontSize:'14px', fontWeight:'700', color:'#1D9E75', marginBottom:'12px' }}>✅ Controlled (React way)</h4>
            <CodeBlock code={`// React state manages the value
// Input value always reflects state
const [name, setName] = useState('');

<input
  value={name}
  onChange={e => setName(e.target.value)}
/>`} />
            <p style={{ fontSize:'12px', color:'#6B7280', marginTop:'8px' }}>Real-time validation, easy to reset, full control over the value.</p>
          </div>
        </div>

        <div style={{ background:'#fff', border:'1px solid #E5E7EB', borderRadius:'12px', padding:'20px' }}>
          <h4 style={{ fontSize:'14px', fontWeight:'700', marginBottom:'12px' }}>One handler for ALL inputs</h4>
          <CodeBlock code={`// Use name attribute + computed property key
function handleChange(e) {
  const { name, value, type, checked } = e.target
  setForm(prev => ({
    ...prev,
    [name]: type === 'checkbox' ? checked : value
  }))
}

// Every input just needs name + value + onChange:
<input name="email"    value={form.email}    onChange={handleChange} />
<input name="password" value={form.password} onChange={handleChange} />
<input name="agree" type="checkbox" checked={form.agree} onChange={handleChange} />`} />
        </div>
      </Section>

      {/* FORMS */}
      <Section tag="Practice" title="Form Examples" dark>
        <TabSection tabs={[
          { label:'Login Form',        content:<LoginForm /> },
          { label:'Registration Form', content:<RegisterForm /> },
          { label:'Profile Editor',    content:<ProfileForm /> },
          { label:'Job Search',        content:<SearchForm /> },
        ]} />
      </Section>

      {/* VALIDATION PATTERNS */}
      <Section tag="Patterns" title="Validation Strategies">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'20px' }}>
          {[
            {
              title:'On Submit Only',
              when:'Simple forms, fewer distractions',
              code:`function handleSubmit(e) {
  e.preventDefault();
  const errs = validate(form);
  if (Object.keys(errs).length) {
    setErrors(errs);
    return;
  }
  submitForm();
}`
            },
            {
              title:'On Blur (when leaving field)',
              when:'Better UX — validate after user finishes',
              code:`function handleBlur(e) {
  const { name, value } = e.target;
  setTouched(prev => ({ ...prev, [name]: true }));
  setErrors(prev => ({
    ...prev,
    [name]: validateField(name, value)
  }));
}`
            },
            {
              title:'Real-time (on every keystroke)',
              when:'Password strength, character counters',
              code:`function handleChange(e) {
  const { name, value } = e.target;
  setForm(prev => ({ ...prev, [name]: value }));

  // Validate immediately (only if already touched)
  if (touched[name]) {
    setErrors(prev => ({
      ...prev,
      [name]: validateField(name, value)
    }));
  }
}`
            },
            {
              title:'Touched + Dirty Pattern',
              when:'Show errors only after user interacts',
              code:`// touched: which fields user has visited
// dirty: form has unsaved changes
const [touched, setTouched] = useState({});

// Only show error if field was touched:
error={touched.email && errors.email}

// Check if form is dirty:
const dirty = JSON.stringify(form)
           !== JSON.stringify(saved);`
            },
          ].map(p => (
            <div key={p.title} style={{ background:'#fff', border:'1px solid #E5E7EB', borderRadius:'12px', padding:'20px' }}>
              <h4 style={{ fontSize:'14px', fontWeight:'700', marginBottom:'4px' }}>{p.title}</h4>
              <p style={{ fontSize:'12px', color:'#6B7280', marginBottom:'12px' }}>Best for: {p.when}</p>
              <CodeBlock code={p.code} />
            </div>
          ))}
        </div>
      </Section>

      <footer style={{ background:'#1A1A2E', color:'rgba(255,255,255,0.4)', textAlign:'center', padding:'24px', fontSize:'13px' }}>
        Day 19 — Forms & Controlled Components · Josheel Bharat · 40-Day Full Stack Sprint
      </footer>

    </div>
  )
}

export default App