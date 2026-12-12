import mongoose from "mongoose";
const GeneratorSchema = new mongoose.Schema({
    name: String,
    salary: Number,
    language: String,
    city: String,
    isManager: Boolean
});

const Employee = mongoose.model("Employee", GeneratorSchema);
export default Employee;
