const express = require("express");
const router = express.Router();
const Submission = require("../models/Submission");

router.post("/", async (req, res) => {
  const submission = new Submission(req.body);
  await submission.save();
  res.json(submission);
});

router.get("/form/:formId", async (req, res) => {
  const submissions = await Submission.find({ formId: req.params.formId });
  res.json(submissions);
});

module.exports = router;
