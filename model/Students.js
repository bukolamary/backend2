const { default: mongoose } = require("mongoose");

const studentSchema = new mongoose.Schema({
name: String,
age: Number,
course: String,
enrolled: { type: Boolean, default:true }
})
 module.exports = mongoose.model("students", studentSchema)