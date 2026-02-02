import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ role }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="sidebar">
      <Link to="/admin" className={isActive('/admin') && location.pathname === '/admin' ? 'sidebar-link active' : 'sidebar-link'}>
        Dashboard
      </Link>
      {role === 'ADMIN' && (
        <>
          <Link to="/admin/students" className={isActive('/admin/students') ? 'sidebar-link active' : 'sidebar-link'}>
            Students
          </Link>
          <Link to="/admin/courses" className={isActive('/admin/courses') ? 'sidebar-link active' : 'sidebar-link'}>
            Courses
          </Link>
        </>
      )}
    </div>
  );
};

export default Sidebar;
