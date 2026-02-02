import './StudentDashboard.css';
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import { toast } from 'react-toastify';
import { useAuth } from '../auth/AuthContext';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudentProfile();
  }, []);

  const fetchStudentProfile = async () => {
    try {
      const res = await api.get(`/students/profile/${user.id}`);
      setStudent(res.data);
    } catch (error) {
      toast.error('Failed to load student profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="student-layout">
        <Navbar />
        <div className="student-loading">Loading...</div>
      </div>
    );
  }

  const displayName = student?.user?.name ?? user?.name ?? 'Student';
  const displayEmail = student?.user?.email ?? user?.email ?? '';

  return (
    <div className="student-layout">
      <Navbar />

      <div className="student-content glass-card">
        <h2>Welcome, {displayName}</h2>

        <div className="student-info">
          <p><strong>Email:</strong> {displayEmail}</p>
          <p><strong>Phone:</strong> {student?.phone || 'Not updated'}</p>
          <p><strong>Address:</strong> {student?.address || 'Not updated'}</p>
        </div>

        <div className="student-note">
          <p>You can update your profile information from profile settings.</p>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
