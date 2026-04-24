import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [marks, setMarks] = useState("");
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.course.toLowerCase().includes(search.toLowerCase())
  );

  const averageMarks = filteredStudents.length > 0 
    ? (filteredStudents.reduce((sum, s) => sum + parseFloat(s.marks), 0) / filteredStudents.length).toFixed(1)
    : 0;

  const handleSubmit = () => {
    if (!name.trim() || !course.trim() || !marks.trim()) {
      setError('Please fill all fields');
      setTimeout(() => setError(''), 3000);
      return;
    }
    if (parseFloat(marks) < 0 || parseFloat(marks) > 100) {
      setError('Marks must be between 0 and 100');
      setTimeout(() => setError(''), 3000);
      return;
    }

    if (editingId) {
      // Update
      setStudents(students.map(s => s.id === editingId 
        ? {...s, name, course, marks} 
        : s
      ));
      setEditingId(null);
    } else {
      // Add
      const id = Date.now();
      setStudents([...students, {id, name, course, marks}]);
    }

    setName('');
    setCourse('');
    setMarks('');
    setError('');
  };

  const startEdit = (student) => {
    setName(student.name);
    setCourse(student.course);
    setMarks(student.marks);
    setEditingId(student.id);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  return (
    <div className="app-container">
      <div className="card">
        <h2>Students Dashboard</h2>
        
        {error && <div className="error">{error}</div>}

        <div className="form-group">
          <input
            type="text"
            className="search-input"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          
          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />
          <input
            type="number"
            min="0"
            max="100"
            placeholder="Marks (0-100)"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
          />
          <button 
            className={`btn ${editingId ? '' : ''}`}
            onClick={handleSubmit}
          >
            {editingId ? 'Update Student' : 'Add Student'}
          </button>
        </div>

        <div className="stats">
          <div className="stat-card">
            <h3>{filteredStudents.length}</h3>
            <p>Total Students</p>
          </div>
          <div className="stat-card">
            <h3>{averageMarks}%</h3>
            <p>Average Marks</p>
          </div>
        </div>

        <ul className="students-list">
          {filteredStudents.map((s) => (
            <li key={s.id} className="student-item">
              <div className="student-info">
                <div className="student-name">{s.name}</div>
                <div className="student-details">
                  {s.course} • {s.marks} marks
                </div>
              </div>
              <div>
                <button className="btn btn-edit" onClick={() => startEdit(s)}>
                  Edit
                </button>
                <button 
                  className="btn btn-danger"
                  onClick={() => deleteStudent(s.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        {filteredStudents.length === 0 && (
          <p style={{textAlign: 'center', color: '#6b7280', fontStyle: 'italic'}}>
            {search ? 'No students match your search.' : 'No students added yet. Add your first student!'}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
