const express = require('express');
const router = express.Router();
const Result = require('../models/Result');

// GET all
router.get('/', async (req, res) => {
  const results = await Result.find().sort({ date: -1 });
  res.json(results);
});

// POST (Simplified Bulk)
router.post('/', async (req, res) => {
  console.log("!!! SYSTEM TRIGGERED !!!");
  console.log("DATA RECEIVED:", JSON.stringify(req.body, null, 2));

  try {
    const data = req.body;
    const entries = Array.isArray(data) ? data : [data];

    const savedResults = await Result.insertMany(entries);
    console.log("✅ SUCCESSFULLY SAVED:", savedResults.length, "items");

    res.status(201).json({ message: "Bulk Ingestion Successful", count: savedResults.length });
  } catch (err) {
    console.log("❌ DATABASE REJECTED DATA:", err.message);
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;