const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  nombre: String,
  codigo: String,
  descripcion: String,
  profesorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Profesor",
  },
});

module.exports = mongoose.model("Course", courseSchema);
