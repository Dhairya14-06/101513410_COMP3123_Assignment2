import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../api/axiosClient";

const EmployeeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        const res = await axiosClient.get(`/employee/${id}`); 
        setEmployee(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load employee");
      }
    };
    loadEmployee();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await axiosClient.delete(`/employee/${id}`);
      navigate("/employees");
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  if (error) return <p style={{ color: "red", margin: 40 }}>{error}</p>;
  if (!employee) return <p style={{ margin: 40 }}>Loading...</p>;

  return (
    <div style={{ maxWidth: 600, margin: "40px auto" }}>
      <h2>Employee Details</h2>
      <p><strong>Name:</strong> {employee.first_name} {employee.last_name}</p>
      <p><strong>Email:</strong> {employee.email}</p>
      <p><strong>Position:</strong> {employee.position}</p>
      <p><strong>Department:</strong> {employee.department}</p>
      <p><strong>Salary:</strong> {employee.salary}</p>
      <p><strong>Date of Joining:</strong> {employee.date_of_joining?.substring(0,10)}</p>

      <button onClick={() => navigate(`/employees/${id}/edit`)}>Edit</button>
      <button style={{ marginLeft: 8 }} onClick={handleDelete}>Delete</button>
      <button style={{ marginLeft: 8 }} onClick={() => navigate("/employees")}>
        Back to List
      </button>
    </div>
  );
};

export default EmployeeDetailPage;
