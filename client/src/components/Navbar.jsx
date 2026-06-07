import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <div className="logo">CertEngine</div>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/certification">Engineering Courses</Link>
        <Link to="/login">Portal Access</Link>
      </div>
    </nav>
  );
};

export default Navbar;
