import { useState } from 'react'
import StudentForm from './components/StudentForm.jsx'
import StudentTable from './components/StudentTable.jsx'
import { useStudents } from './hooks/useStudents.js'
import { COURSES } from './constants.js'

export default function App() {
  const { students, error, addStudent, updateStudent, deleteStudent } = useStudents()
  const [editing, setEditing] = useState(null)
  const [query, setQuery] = useState('')
  const [course, setCourse] = useState('')

  const q = query.trim().toLowerCase()
  const visible = students.filter(
    (s) =>
      (!course || s.course === course) &&
      [s.name, s.rollNo, s.email].some((v) => v.toLowerCase().includes(q))
  )

  const save = async (data) => {
    if (!editing) return addStudent(data)
    const ok = await updateStudent(editing.id, data)
    if (ok) setEditing(null)
    return ok
  }

  const remove = async (student) => {
    if (!window.confirm(`Delete ${student.name}?`)) return
    const ok = await deleteStudent(student.id)
    if (ok && editing?.id === student.id) setEditing(null)
  }

  const edit = (student) => {
    setEditing(student)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const graded = students.filter((s) => s.cgpa != null)
  const average = graded.length
    ? (graded.reduce((sum, s) => sum + Number(s.cgpa), 0) / graded.length).toFixed(2)
    : '-'

  return (
    <main>
      <h1>Student Management System</h1>
      {error && <p className="card alert" role="alert">{error}</p>}

      <section className="stats">
        <div className="card"><strong>{students.length}</strong>Students</div>
        <div className="card"><strong>{new Set(students.map((s) => s.course)).size}</strong>Courses</div>
        <div className="card"><strong>{average}</strong>Average CGPA</div>
      </section>

      {/* key resets the form when switching between add and edit */}
      <StudentForm
        key={editing?.id ?? 'new'}
        students={students}
        editing={editing}
        onSave={save}
        onCancel={() => setEditing(null)}
      />

      <section className="card">
        <div className="filters">
          <input
            aria-label="Search students"
            placeholder="Search by name, roll no or email"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select aria-label="Filter by course" value={course} onChange={(e) => setCourse(e.target.value)}>
            <option value="">All courses</option>
            {COURSES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <StudentTable students={visible} onEdit={edit} onDelete={remove} />
      </section>
    </main>
  )
}
