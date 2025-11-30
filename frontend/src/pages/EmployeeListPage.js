import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";

const EmployeeListPage = () => {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axiosClient.get("/employee");
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await axiosClient.delete(`/employee/${id}`);
      setEmployees((prev) => prev.filter((e) => e._id !== id));
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  if (loading) {
    return <p style={{ margin: 40 }}>Loading employees...</p>;
  }

  return (
    <div style={{ margin: "40px auto", maxWidth: 900 }}>
      <h2>Employees</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ marginBottom: 10 }}>
        <button onClick={() => navigate("/employees/new")}>Add Employee</button>
        <button
          style={{ marginLeft: 8 }}
          onClick={() => navigate("/search")}
        >
          Search Employees
        </button>
      </div>

      <table
        border="1"
        cellPadding="8"
        cellSpacing="0"
        style={{ width: "100%", textAlign: "left" }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Position</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No employees yet.
              </td>
            </tr>
          ) : (
            employees.map((emp) => (
              <tr key={emp._id}>
                <td>{emp.first_name} {emp.last_name}</td>
                <td>{emp.email}</td>
                <td>{emp.position}</td>
                <td>{emp.department}</td>
                <td>
                  <button
                    onClick={() => navigate(`/employees/${emp._id}`)}
                  >
                    View
                  </button>
                  <button
                    style={{ marginLeft: 6 }}
                    onClick={() => navigate(`/employees/${emp._id}/edit`)}
                  >
                    Edit
                  </button>
                  <button
                    style={{ marginLeft: 6 }}
                    onClick={() => handleDelete(emp._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeListPage;
