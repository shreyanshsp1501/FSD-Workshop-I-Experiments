import { useEffect, useState } from 'react';
import { getStudents, addStudent, deleteStudent } from './services/studentService.js';

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ rollNo: '', name: '', age: '', branch: '' });
  const [message, setMessage] = useState('');

  const loadStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setMessage(err.message);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addStudent({ ...form, age: Number(form.age) });
      setForm({ rollNo: '', name: '', age: '', branch: '' });
      setMessage('Student added');
      loadStudents();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteStudent(id);
      setMessage('Student deleted');
      loadStudents();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Student Management System</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <input placeholder="Roll No" value={form.rollNo} onChange={(e) => setForm({ ...form, rollNo: e.target.value })} required />
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Age" type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} required />
        <input placeholder="Branch" value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} required />
        <button type="submit">Add Student</button>
      </form>
      {message && <p>{message}</p>}
      <h2>Students</h2>
      <ul>
        {students.map((s) => (
          <li key={s._id} style={{ marginBottom: '0.5rem' }}>
            {s.rollNo} - {s.name} ({s.age}) - {s.branch}{' '}
            <button onClick={() => handleDelete(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
