const mongoose = require("mongoose");

const FormSchema = new mongoose.Schema({
  name: String,
  schema: String, // stringified JSON from formBuilder
});

module.exports = mongoose.model("Form", FormSchema);
