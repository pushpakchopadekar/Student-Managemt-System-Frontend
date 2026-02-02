import { useEffect, useState } from "react";
import axios from "axios";
import './AdminDashboard.css';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    // Fetch all students from backend
    axios.get("http://localhost:8080/api/students")
      .then(res => setStudents(res.data))
      .catch(err => console.log("Error fetching students:", err));
  }, []);

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>
      <p className="admin-welcome">
        Welcome to the Student Management System. Use the sidebar to manage Students and Courses.
      </p>

      {/* Summary */}
      <div className="dashboard-summary">
        <div className="summary-card">
          <h3>Total Students</h3>
          <p>{students.length}</p>
        </div>
      </div>

      {/* Recent Students */}
      <h3>Recent Students</h3>
      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
          </tr>
        </thead>
        <tbody>
          {students.slice(0, 5).map(student => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.user?.name}</td>
              <td>{student.user?.email}</td>
              <td>{student.phone}</td>
              <td>{student.address}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Quick Actions */}
      <div className="dashboard-buttons">
       
<Link to="/admin/students/add">
  <button type="button">Add Student</button>
</Link>
       

 <Link to="/admin/students">
  <button type="button">View Student List</button>
</Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
