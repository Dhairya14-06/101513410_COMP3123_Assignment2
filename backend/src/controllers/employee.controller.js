import Employee from "../models/Employee.js";

export const listEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();
    return res.status(200).json(employees);
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

export const createEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body);

    return res.status(201).json({
      message: "Employee created successfully.",
      employee_id: employee._id
    });
  } catch (error) {
    return res.status(400).json({ status: false, message: error.message });
  }
};

export const getEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.eid);
    if (!employee) {
      return res.status(404).json({ status: false, message: "Employee not found" });
    }
    return res.status(200).json(employee);
  } catch (error) {
    return res.status(400).json({ status: false, message: error.message });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.eid, req.body, {
      new: true
    });

    if (!employee) {
      return res.status(404).json({ status: false, message: "Employee not found" });
    }

    return res.status(200).json({
      message: "Employee details updated successfully.",
      employee
    });
  } catch (error) {
    return res.status(400).json({ status: false, message: error.message });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.query.eid);
    if (!employee) {
      return res.status(404).json({ status: false, message: "Employee not found" });
    }
    return res.status(204).send();
  } catch (error) {
    return res.status(400).json({ status: false, message: error.message });
  }
};

export const searchEmployees = async (req, res) => {
  try {
    const { department, position } = req.query;

    const filter = {};
    if (department) filter.department = department;
    if (position) filter.position = position;

    const employees = await Employee.find(filter);
    return res.status(200).json(employees);
  } catch (error) {
    return res.status(400).json({ status: false, message: error.message });
  }
};
