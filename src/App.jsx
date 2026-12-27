import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem('students')
      return savedStudents ? JSON.parse(savedStudents) : []
    } catch {
      return []
    }
  })

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [course, setCourse] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [editId, setEditId] = useState(null)
  const [activeSection, setActiveSection] = useState('dashboard')

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students))
  }, [students])

  function navigateTo(section) {
    setActiveSection(section)

    document.getElementById(section)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!name.trim() || !email.trim() || !course.trim()) {
      alert('Please fill all the fields')
      return
    }

    if (editId !== null) {
      setStudents(students.map(student =>
        student.id === editId
          ? { ...student, name: name.trim(), email: email.trim(), course: course.trim() }
          : student
      ))
      alert('Student updated successfully!')
    } else {
      const newStudent = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        course: course.trim()
      }

      setStudents([...students, newStudent])
      alert('Student registered successfully!')
    }

    clearForm()
  }

  function clearForm() {
    setName('')
    setEmail('')
    setCourse('')
    setEditId(null)
  }

  function handleEdit(id) {
    const student = students.find(s => s.id === id)

    if (!student) return

    setName(student.name)
    setEmail(student.email)
    setCourse(student.course)
    setEditId(id)

    navigateTo('registration')
  }

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    )

    if (confirmDelete) {
      setStudents(students.filter(student => student.id !== id))

      if (editId === id) {
        clearForm()
      }
    }
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">🎓</span>
          <h2>Student MS</h2>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <button
          className={activeSection === 'dashboard' ? 'active' : ''}
          onClick={() => navigateTo('dashboard')}
        >
          <span className="nav-icon">🏠</span>
          <span>Dashboard</span>
        </button>

        <button
          className={activeSection === 'students' ? 'active' : ''}
          onClick={() => navigateTo('students')}
        >
          <span className="nav-icon">👨‍🎓</span>
          <span>Students</span>
        </button>

        <button
          className={activeSection === 'registration' ? 'active' : ''}
          onClick={() => navigateTo('registration')}
        >
          <span className="nav-icon">📝</span>
          <span>Registration</span>
        </button>
      </aside>

      {/* Main content */}
      <main className="main-content">

        {/* Dashboard */}
        <section id="dashboard">
          <header className="header">
            <div>
              <h1>Student Management System</h1>
              <p className="subtitle">
                Register and manage student details
              </p>
            </div>
          </header>

          <section className="stats">
            <div className="stat-card">
              <h3>Total Students</h3>
              <h2>{students.length}</h2>
            </div>

            <div className="stat-card">
              <h3>Total Courses</h3>
              <h2>
                {new Set(students.map(s => s.course.toLowerCase())).size}
              </h2>
            </div>

            <div className="stat-card">
              <h3>Total Registrations</h3>
              <h2>{students.length}</h2>
            </div>
          </section>
        </section>

        {/* Registration */}
        <section id="registration" className="form-card">
          <h2>
            {editId !== null ? 'Edit Student' : 'Student Registration'}
          </h2>

          <form className="student-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Student Name"
              value={name}
              onChange={e => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />

            <input
              type="text"
              placeholder="Course"
              value={course}
              onChange={e => setCourse(e.target.value)}
            />

            <button type="submit">
              {editId !== null ? 'Update Student' : 'Register Student'}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="cancel-btn"
                onClick={clearForm}
              >
                Cancel
              </button>
            )}
          </form>
        </section>

        {/* Students */}
        <section id="students" className="students-card">
          <h2>Registered Students</h2>

          <input
            className="search-input"
            type="text"
            placeholder="Search student by name..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />

          {filteredStudents.length === 0 ? (
            <p>
              {students.length === 0
                ? 'No students registered yet.'
                : 'No matching students found.'}
            </p>
          ) : (
            filteredStudents.map(student => (
              <div className="student-card" key={student.id}>
                <h3>{student.name}</h3>
                <p>{student.email}</p>
                <p>{student.course}</p>

                <button
                  className="edit-btn"
                  onClick={() => handleEdit(student.id)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(student.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>

      </main>
    </div>
  )
}

export default App