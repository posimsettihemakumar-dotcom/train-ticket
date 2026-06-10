import { Link, useNavigate } from "react-router-dom";
import "../css/Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2>Train Booking</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/search">
          Search Trains
        </Link>

        <Link to="/history">
          Booking History
        </Link>
        <Link to="/dashboard">
            Dashboard
            </Link>

        <button onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;