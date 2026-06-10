import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import "../css/Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <div className="home-container">
        <h1>🚆 Train Ticket Booking System</h1>

        <p className="subtitle">
          Book train tickets quickly, securely, and conveniently.
        </p>

        <div className="home-cards">

          <div className="card">
            <h3>🔍 Search Trains</h3>
            <p>
              🚆 Find available trains between source and destination.
            </p>

            <Link to="/search">
              <button>Search Trains</button>
            </Link>
          </div>

          <div className="card">
            <h3>📜 Booking History</h3>
            <p>
              🎟️ View all your booked tickets and travel records.
            </p>

            <Link to="/history">
              <button>View History</button>
            </Link>
          </div>

          <div className="card">
            <h3>📝 Register</h3>
            <p>
              👤 Create a new account and start booking tickets.
            </p>

            <Link to="/register">
              <button>Register</button>
            </Link>
          </div>

          <div className="card">
            <h3>🔐 Login</h3>
            <p>
              🚪 Access your account securely.
            </p>

            <Link to="/login">
              <button>Login</button>
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}

export default Home;