import './Navbar.css';
import { useAuth } from '../auth/AuthContext';

const Navbar = () => {
  const { logout } = useAuth();
  return (
    <div className="navbar">
      <h3>Student Management System</h3>
      <button onClick={logout} className="navbar-logout">Logout</button>
    </div>
  );
};

export default Navbar;
