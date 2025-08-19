import { NavLink } from 'react-router-dom';
import { FiHome, FiBook, FiPlusCircle } from 'react-icons/fi';
import './Menu.css';

const Menu = () => {
  return (
    <div className="menu">
      <div className="menu-header">
        <h3>CourseHub</h3>
      </div>
      
      <nav className="nav-links">
        <NavLink to="/" className="nav-link" activeClassName="active">
          <FiHome className="nav-icon" />
          <span>Home</span>
        </NavLink>
        
        <NavLink to="/courses" className="nav-link" activeClassName="active">
          <FiBook className="nav-icon" />
          <span>Courses</span>
        </NavLink>
        
        <NavLink to="/addCourses" className="nav-link" activeClassName="active">
          <FiPlusCircle className="nav-icon" />
          <span>Add Course</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default Menu;