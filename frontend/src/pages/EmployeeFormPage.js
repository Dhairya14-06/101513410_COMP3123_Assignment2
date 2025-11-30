import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { useNavigate, useParams } from "react-router-dom";

const emptyForm = {
  first_name: "",
  last_name: "",
  email: "",
  position: "",
  salary: "",
  date_of_joining: "",
  department: "",
};

const EmployeeFormPage = () => {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { id } = useParams(); 
  const navigate = useNavigate();

  const isEdit = Boolean(id);

  useEffect(() => {
    const loadEmployee = async () => {
      if (!isEdit) return;
      try {
        setLoading(true);

        const res = await axiosClient.get(`/employee/${id}`);
        const emp = res.data;

        setForm({
          first_name: emp.first_name || "",
          last_name: emp.last_name || "",
          email: emp.email || "",
          position: emp.position || "",
          salary: emp.salary || "",
          date_of_joining: emp.date_of_joining
            ? emp.date_of_joining.substring(0, 10)
            : "",
          department: emp.department || "",
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load employee");
      } finally {
        setLoading(false);
      }
    };

    loadEmployee();
  }, [id, isEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      ...form,
      salary: Number(form.salary),
    };

    try {
      if (isEdit) {
        await axiosClient.put(`/employee/${id}`, payload);
      } else {
        await axiosClient.post("/employee", payload);
      }
      navigate("/employees");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Save failed");
    }
  };

  if (loading) return <p style={{ margin: 40 }}>Loading...</p>;

  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <h2>{isEdit ? "Edit Employee" : "Add Employee"}</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>First Name</label>
        <input
          name="first_name"
          value={form.first_name}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: 8 }}
          required
        />

        <label>Last Name</label>
        <input
          name="last_name"
          value={form.last_name}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: 8 }}
          required
        />

        <label>Email</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: 8 }}
          required
        />

        <label>Position</label>
        <input
          name="position"
          value={form.position}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: 8 }}
          required
        />

        <label>Salary</label>
        <input
          name="salary"
          type="number"
          value={form.salary}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: 8 }}
          required
        />

        <label>Date of Joining</label>
        <input
          name="date_of_joining"
          type="date"
          value={form.date_of_joining}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: 8 }}
          required
        />

        <label>Department</label>
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: 8 }}
          required
        />

        <button style={{ width: "100%", marginTop: 10 }}>
          {isEdit ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
};

export default EmployeeFormPage;
