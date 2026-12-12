export default function StudentTable({ students, onEdit, onDelete }) {
  if (!students.length) return <p className="empty">No students to show.</p>

  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            {['Roll no', 'Name', 'Email', 'Phone', 'DOB', 'Gender', 'Course', 'Year', 'CGPA', 'Address', 'Actions'].map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.rollNo}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.phone}</td>
              <td>{s.dob}</td>
              <td>{s.gender}</td>
              <td>{s.course}</td>
              <td>{s.year}</td>
              <td>{s.cgpa ?? '-'}</td>
              <td>{s.address || '-'}</td>
              <td>
                <button className="secondary" onClick={() => onEdit(s)}>Edit</button>{' '}
                <button className="danger" onClick={() => onDelete(s)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
