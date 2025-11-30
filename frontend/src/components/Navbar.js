import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#282c34",
        color: "#fff",
      }}
    >
      <div>
        <Link to="/employees" style={{ color: "#61dafb", textDecoration: "none", fontWeight: "bold" }}>
          Employee Manager
        </Link>
      </div>

      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        {token && (
          <>
            <Link to="/employees" style={{ color: "#fff", textDecoration: "none" }}>
              Employees
            </Link>
            <Link to="/employees/new" style={{ color: "#fff", textDecoration: "none" }}>
              Add Employee
            </Link>
            <Link to="/search" style={{ color: "#fff", textDecoration: "none" }}>
              Search
            </Link>
          </>
        )}

        {!token && (
          <>
            <Link to="/login" style={{ color: "#fff", textDecoration: "none" }}>
              Login
            </Link>
            <Link to="/signup" style={{ color: "#fff", textDecoration: "none" }}>
              Signup
            </Link>
          </>
        )}

        {token && (
          <button
            onClick={handleLogout}
            style={{
              padding: "4px 10px",
              borderRadius: "4px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
