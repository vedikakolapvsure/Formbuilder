const express = require("express");
const router = express.Router();
const Form = require("../models/Form");

router.get("/", async (req, res) => {
  const forms = await Form.find();
  res.json(forms);
});

router.get("/:id", async (req, res) => {
  const form = await Form.findById(req.params.id);
  res.json(form);
});

router.post("/", async (req, res) => {
  const form = new Form(req.body);
  await form.save();
  res.json(form);
});

router.put("/:id", async (req, res) => {
  const form = await Form.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(form);
});

router.delete("/:id", async (req, res) => {
  await Form.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
