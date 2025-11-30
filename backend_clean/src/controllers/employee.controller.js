import Employee from "../models/Employee.js";

export const createEmployee = async (req, res) => {
  try {
    const { first_name, last_name, email, gender, salary } = req.body;

    const employee = await Employee.create({
      first_name,
      last_name,
      email,
      gender,
      salary,
    });

    res.status(201).json({
      message: "Employee created successfully",
      employee,
    });
  } catch (err) {
    console.error("Create employee error:", err);
    res.status(500).json({ message: "Server error while creating employee" });
  }
};

export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    console.error("Get employees error:", err);
    res.status(500).json({ message: "Server error while fetching employees" });
  }
};

export const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.json(employee);
  } catch (err) {
    console.error("Get employee by ID error:", err);
    res.status(500).json({ message: "Server error while fetching employee" });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const { first_name, last_name, email, gender, salary } = req.body;

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      { first_name, last_name, email, gender, salary },
      { new: true }
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({
      message: "Employee updated successfully",
      employee,
    });
  } catch (err) {
    console.error("Update employee error:", err);
    res.status(500).json({ message: "Server error while updating employee" });
  }
};


export const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    console.error("Delete employee error:", err);
    res.status(500).json({ message: "Server error while deleting employee" });
  }
};
