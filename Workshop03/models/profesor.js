const mongoose = require("mongoose");

const profesorSchema = new mongoose.Schema({
  nombre: String,
  apellidos: String,
  cedula: String,
  edad: Number,
});

module.exports = mongoose.model("Profesor", profesorSchema);
