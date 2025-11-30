import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    first_name: { type: String, required: true },
    last_name:  { type: String, required: true },
    email:      { type: String, required: true, unique: true },

    gender:     { type: String },           

    position:       { type: String },
    department:     { type: String },
    dateOfJoining:  { type: Date },

    salary:     { type: Number, required: true },
  },
  { timestamps: true }
);

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;
