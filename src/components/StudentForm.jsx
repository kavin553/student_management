import { useState } from 'react'
import { COURSES, YEARS, GENDERS, EMPTY_STUDENT } from '../constants.js'

function validate(form, students, editingId) {
  const errors = {}
  const others = students.filter((s) => s.id !== editingId)
  const roll = form.rollNo.trim().toLowerCase()
  const email = form.email.trim().toLowerCase()

  if (!roll) errors.rollNo = 'Roll number is required'
  else if (others.some((s) => s.rollNo.toLowerCase() === roll)) errors.rollNo = 'Roll number already exists'
  if (form.name.trim().length < 2) errors.name = 'Enter the full name'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email'
  else if (others.some((s) => s.email.toLowerCase() === email)) errors.email = 'Email already exists'
  if (!/^\d{10}$/.test(form.phone.trim())) errors.phone = 'Enter a 10-digit number'
  if (!form.dob) errors.dob = 'Date of birth is required'
  else if (new Date(form.dob) > new Date()) errors.dob = 'Date cannot be in the future'
  if (!form.gender) errors.gender = 'Select a gender'
  if (!form.course) errors.course = 'Select a course'
  if (!form.year) errors.year = 'Select a year'
  const cgpa = Number(form.cgpa)
  if (form.cgpa !== '' && !(cgpa >= 0 && cgpa <= 10)) errors.cgpa = 'CGPA must be 0 to 10'
  return errors
}

function Field({ label, error, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {error && <small>{error}</small>}
    </label>
  )
}

export default function StudentForm({ students, editing, onSave, onCancel }) {
  const [form, setForm] = useState(() =>
    // the database returns cgpa as a number or null; inputs need strings
    Object.fromEntries(Object.keys(EMPTY_STUDENT).map((k) => [k, String(editing?.[k] ?? '')]))
  )
  const [errors, setErrors] = useState({})

  const bind = (name) => ({
    name,
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  })

  const submit = async (e) => {
    e.preventDefault()
    const found = validate(form, students, editing?.id)
    setErrors(found)
    if (Object.keys(found).length) return
    const clean = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]))
    // keep the typed values if the server rejects them
    if (await onSave(clean)) setForm(EMPTY_STUDENT)
  }

  const options = (list, placeholder) => (
    <>
      <option value="">{placeholder}</option>
      {list.map((v) => <option key={v}>{v}</option>)}
    </>
  )

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h2>{editing ? 'Edit student' : 'Add student'}</h2>
      <div className="grid">
        <Field label="Roll number *" error={errors.rollNo}><input {...bind('rollNo')} /></Field>
        <Field label="Full name *" error={errors.name}><input {...bind('name')} /></Field>
        <Field label="Email *" error={errors.email}><input type="email" {...bind('email')} /></Field>
        <Field label="Phone *" error={errors.phone}><input type="tel" maxLength="10" {...bind('phone')} /></Field>
        <Field label="Date of birth *" error={errors.dob}><input type="date" {...bind('dob')} /></Field>
        <Field label="Gender *" error={errors.gender}><select {...bind('gender')}>{options(GENDERS, 'Select')}</select></Field>
        <Field label="Course *" error={errors.course}><select {...bind('course')}>{options(COURSES, 'Select')}</select></Field>
        <Field label="Year *" error={errors.year}><select {...bind('year')}>{options(YEARS, 'Select')}</select></Field>
        <Field label="CGPA" error={errors.cgpa}><input type="number" min="0" max="10" step="0.01" {...bind('cgpa')} /></Field>
        <Field label="Address"><input {...bind('address')} /></Field>
      </div>
      <div className="actions">
        <button type="submit">{editing ? 'Save changes' : 'Add student'}</button>
        {editing && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
