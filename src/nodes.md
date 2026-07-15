# Day 19 - Forms & Controlled Components

## Controlled vs Uncontrolled
Controlled   — React state owns the value. value={state} onChange={setState}
Uncontrolled — DOM owns the value. Read with ref on submit.

Always use controlled inputs in React — full control, easy validation.

## The Golden Pattern — One Handler for All Inputs
function handleChange(e) {
  const { name, value, type, checked } = e.target
  setForm(prev => ({
    ...prev,
    [name]: type === 'checkbox' ? checked : value
  }))
}

## Input Types in React
text/email/password/number/tel/url → value + onChange
checkbox     → checked + onChange (e.target.checked)
radio        → checked={val === option} + onChange
select       → value + onChange (same as text)
textarea     → value + onChange (same as text)
file         → uncontrolled (use ref, value doesn't work)

## Validation Strategies
On submit     — validate all at once, show all errors
On blur       — validate field when user leaves it
Real-time     — validate on every keystroke (use sparingly)
Touched flag  — only show errors for fields user has visited

## Touched + Dirty Pattern
touched = which fields user has interacted with
dirty   = form has unsaved changes vs saved state

Show errors only when: touched[field] && errors[field]
Disable save button when: !dirty
Show unsaved indicator when: dirty

## Password Strength
Check multiple criteria with regex:
/[A-Z]/.test(password)   — has uppercase
/[0-9]/.test(password)   — has number
/[^A-Za-z0-9]/.test(pw)  — has special char
password.length >= 8      — long enough
Score = how many pass. Map to Weak/Fair/Good/Strong.

## Form Reset
setForm(INITIAL_VALUES)  — reset to defaults
setErrors({})            — clear errors
setTouched({})           — clear touched state

## What I built today
- Login form (email + password + show/hide toggle)
- Registration form (8 fields + password strength + skills)
- Profile editor (pre-filled + live preview + dirty tracking)
- Job search form (search + 3 filters + results + detail panel)
- FormField reusable component (error/success/hint states)
- SubmitBtn with loading spinner
- PasswordStrength component with 4 criteria checks
- Controlled vs Uncontrolled comparison
- 4 validation strategy patterns with code examples