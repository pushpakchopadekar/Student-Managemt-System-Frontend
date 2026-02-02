import './CourseManagement.css';
import { useEffect, useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

const CourseManagement = () => {
  const [courses, setCourses] = useState([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await api.get('/courses');
      setCourses(res.data);
    } catch (error) {
      toast.error('Failed to fetch courses');
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Course name is required');
      return;
    }
    setLoading(true);
    try {
      await api.post('/courses', { name });
      toast.success('Course added successfully');
      setName('');
      fetchCourses();
    } catch (error) {
      toast.error('Failed to add course');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    try {
      await api.delete(`/courses/${id}`);
      toast.success('Course deleted');
      fetchCourses();
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  return (
    <div className="course-layout">
      <div className="course-card glass-card">
        <h2>Course Management</h2>

        <form onSubmit={handleAdd} className="course-form">
          <input
            type="text"
            placeholder="Enter course name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Adding...' : 'Add Course'}
          </button>
        </form>

        <ul className="course-list">
          {courses.length === 0 && (
            <p className="empty-text">No courses available</p>
          )}
          {courses.map((course) => (
            <li key={course.id} className="course-item">
              <span>{course.name}</span>
              <button type="button" className="course-delete-btn" onClick={() => handleDelete(course.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CourseManagement;
