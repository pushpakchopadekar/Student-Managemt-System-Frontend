import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './auth/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import StudentList from './pages/StudentList';
import StudentForm from './pages/StudentForm';
import StudentEdit from './pages/StudentEdit';
import CourseManagement from './pages/CourseManagement';
import './App.css';

/** Require login; redirect to /login if not authenticated */
function ProtectedRoute({ children, allowedRole }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'ADMIN' ? '/admin' : '/student'} replace />;
  }
  return children;
}

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin" element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminLayout><AdminDashboard /></AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/students" element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminLayout><StudentList /></AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/students/add" element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminLayout><StudentForm /></AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/students/edit/:id" element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminLayout><StudentEdit /></AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/courses" element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminLayout><CourseManagement /></AdminLayout>
          </ProtectedRoute>
        } />

        <Route path="/student" element={
          <ProtectedRoute allowedRole="STUDENT">
            <StudentDashboard />
          </ProtectedRoute>
        } />

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}

/** Admin layout: Sidebar + Navbar + main content */
function AdminLayout({ children }) {
  const { user } = useAuth();
  return (
    <div className="layout">
      <Sidebar role={user?.role} />
      <div className="content">
        <Navbar />
        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}

export default App;
