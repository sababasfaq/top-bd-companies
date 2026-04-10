import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div>
        <Link to="/" className="nav-brand">
          Top Bangladeshi Companies
        </Link>
      </div>
      <div>
        <Link to="/">Home</Link>
        {token ? (
          <>
            <Link to="/admin">Admin</Link>
            <button onClick={handleLogout} className="small-btn logout-btn">
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Admin Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;