
import { useEffect, useState } from 'react'

const API = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api/students`
  : '/api/students'

async function request(url, method = 'GET', body) {
  const res = await fetch(url, {
    method,
    headers: body
      ? { 'Content-Type': 'application/json' }
      : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })

  // Handle empty responses safely
  const text = await res.text()
  let data = null

  if (text.trim()) {
    try {
      data = JSON.parse(text)
    } catch {
      throw new Error('Server returned an invalid JSON response')
    }
  }

  if (!res.ok) {
    throw new Error(
      data?.message || `Request failed with status ${res.status}`
    )
  }

  return data
}

export function useStudents() {
  const [students, setStudents] = useState([])
  const [error, setError] = useState('')

  const run = async (task) => {
    try {
      await task()
      setError('')
      return true
    } catch (err) {
      setError(err.message)
      console.error('API Error:', err)
      return false
    }
  }

  // Fetch students when component loads
  useEffect(() => {
    run(async () => {
      const data = await request(API)
      setStudents(Array.isArray(data) ? data : [])
    })
  }, [])

  // Add student
  const addStudent = (data) =>
    run(async () => {
      const created = await request(API, 'POST', data)
      setStudents((list) => [...list, created])
    })

  // Update student
  const updateStudent = (id, data) =>
    run(async () => {
      const updated = await request(`${API}/${id}`, 'PUT', data)

      setStudents((list) =>
        list.map((s) => (s.id === id ? updated : s))
      )
    })

  // Delete student
  const deleteStudent = (id) =>
    run(async () => {
      await request(`${API}/${id}`, 'DELETE')

      setStudents((list) =>
        list.filter((s) => s.id !== id)
      )
    })

  return {
    students,
    error,
    addStudent,
    updateStudent,
    deleteStudent,
  }
}
