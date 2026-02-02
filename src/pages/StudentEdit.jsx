import './StudentEdit.css';
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { toast } from 'react-toastify';

const StudentEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/students/${id}`);
        const s = res.data;
        setName(s.user?.name || '');
        setPhone(s.phone || '');
        setAddress(s.address || '');
      } catch (error) {
        toast.error('Failed to load student');
        navigate('/admin/students');
      } finally {
        setFetching(false);
      }
    };
    load();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put(`/students/${id}`, { phone, address });
      toast.success('Student updated successfully');
      navigate('/admin/students');
    } catch (error) {
      toast.error('Failed to update student');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="student-edit-loading">Loading...</div>;
  }

  return (
    <div className="student-edit-wrapper">
      <form className="student-form student-edit-form" onSubmit={handleSubmit}>
        <h2>Edit Student</h2>
        <p className="student-edit-name">{name}</p>

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <div className="student-edit-actions">
          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </button>
          <Link to="/admin/students" className="cancel-btn">Cancel</Link>
        </div>
      </form>
    </div>
  );
};

export default StudentEdit;
