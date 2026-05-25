import {
  FaBook,
  FaChartBar,
  FaClipboardList,
  FaSignOutAlt,
} from "react-icons/fa";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import "./index.css";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/");

  };

  return (

    <nav className="navbar">

      <div className="logo">
        ExamShield
      </div>

      <div className="nav-links">

        <Link to="/dashboard">
          <FaBook />
          Dashboard
        </Link>

        <Link to="/results">
          <FaClipboardList />
          Results
        </Link>

        <Link to="/analytics">
          <FaChartBar />
          Analytics
        </Link>

        <button onClick={logout}>
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </nav>

  );

}

export default Navbar;