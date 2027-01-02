import { useState } from 'react'
import './SignupForm.css'

const EMPTY = { name: '', email: '', password: '', confirm: '' }

const FIELDS = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
  { name: 'confirm', label: 'Confirm password', type: 'password', autoComplete: 'new-password' },
]


function validate(v) {
  const errors = {}
  if (v.name.trim().length < 2) errors.name = 'Enter at least 2 characters'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = 'Enter a valid email, like you@example.com'
  if (v.password.length < 8) errors.password = 'Use at least 8 characters'
  if (!v.confirm) errors.confirm = 'Type your password again'
  else if (v.confirm !== v.password) errors.confirm = 'Passwords do not match'
  return errors
}

export default function SignupForm() {
  const [values, setValues] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [done, setDone] = useState(false)

  const errors = validate(values) 

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value })
    setDone(false)
  }

  function handleBlur(e) {
    setTouched({ ...touched, [e.target.name]: true })
  }

  function handleSubmit(e) {
    e.preventDefault() // stop the page reloading
    setTouched({ name: true, email: true, password: true, confirm: true })
    if (Object.keys(errors).length > 0) return
    setDone(true)
    setValues(EMPTY)
    setTouched({})
  }

  return (
    <form className="signup" onSubmit={handleSubmit} noValidate>
      <h2>Create account</h2>

      {FIELDS.map(field => {
        const error = touched[field.name] && errors[field.name]
        return (
          <div className="field" key={field.name}>
            <label htmlFor={field.name}>{field.label}</label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              value={values[field.name]}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={!!error}
              aria-describedby={error ? field.name + '-error' : undefined}
            />
            {error && <p className="error" id={field.name + '-error'}>{error}</p>}
          </div>
        )
      })}

      <button type="submit">Sign up</button>
      {done && <p className="success" role="status">Form is valid. Signed up!</p>}
    </form>
  )
}