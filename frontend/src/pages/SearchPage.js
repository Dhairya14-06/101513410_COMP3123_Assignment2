import React, { useState } from "react";
import axiosClient from "../api/axiosClient";

function SearchPage() {
  const [department, setDepartment] = useState("");
  const [position, setPosition] = useState("");
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");

 const handleSearch = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const res = await axiosClient.get("/emp/employees", {
      params: {
        department,
        position,
      },
    });

    setEmployees(res.data);
  } catch (err) {
    console.error(err);
    setError("Search failed");
  }
};


  return (
    <div style={{ maxWidth: 800, margin: "40px auto" }}>
      <h2>Search Employees</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSearch} style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 10 }}>
          <div>
            <label>Department</label>
            <br />
            <input
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            />
          </div>

          <div>
            <label>Position</label>
            <br />
            <input
              value={position}
              onChange={(e) => setPosition(e.target.value)}
            />
          </div>

          <div style={{ alignSelf: "flex-end" }}>
            <button type="submit">Search</button>
          </div>
        </div>
      </form>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: 10,
        }}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid #000" }}>Name</th>
            <th style={{ border: "1px solid #000" }}>Email</th>
            <th style={{ border: "1px solid #000" }}>Position</th>
            <th style={{ border: "1px solid #000" }}>Department</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No results yet.
              </td>
            </tr>
          ) : (
            employees.map((emp) => (
              <tr key={emp._id}>
                <td style={{ border: "1px solid #000" }}>
                  {emp.first_name} {emp.last_name}
                </td>
                <td style={{ border: "1px solid #000" }}>{emp.email}</td>
                <td style={{ border: "1px solid #000" }}>{emp.position}</td>
                <td style={{ border: "1px solid #000" }}>{emp.department}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default SearchPage;
