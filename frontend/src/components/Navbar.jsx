import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand navbar-dark"
      style={{ backgroundColor: '#2c3e8c', padding: '10px 20px' }}
    >
      <Link className="navbar-brand fw-bold" to="/" style={{ color: '#fff', fontSize: '1rem' }}>
        Item Manager
      </Link>
      <div className="ms-auto d-flex gap-3">
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '0.9rem' }}>
          Home
        </Link>
        <Link to="/add" style={{ color: '#fff', textDecoration: 'none', fontSize: '0.9rem' }}>
          Add Item
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
