import Student from '../models/Student.js'

const FIELDS = ['rollNo', 'name', 'email', 'phone', 'dob', 'gender', 'course', 'year', 'cgpa', 'address']

// Accept only known fields from the request body
const pick = (body = {}) => Object.fromEntries(FIELDS.map((f) => [f, body[f]]))

const notFound = (res) => res.status(404).json({ message: 'Student not found' })

export async function getStudents(req, res) {
  res.json(await Student.find().sort({ createdAt: 1 }))
}

export async function getStudent(req, res) {
  const student = await Student.findById(req.params.id)
  if (!student) return notFound(res)
  res.json(student)
}

export async function createStudent(req, res) {
  res.status(201).json(await Student.create(pick(req.body)))
}

export async function updateStudent(req, res) {
  const student = await Student.findById(req.params.id)
  if (!student) return notFound(res)
  student.set(pick(req.body))
  res.json(await student.save())
}

export async function deleteStudent(req, res) {
  const student = await Student.findByIdAndDelete(req.params.id)
  if (!student) return notFound(res)
  res.status(204).end()
}
