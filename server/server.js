const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// UPDATED DATA MODEL: Now includes Doctor and specific Types
let diagnosticData = [
  { patientId: "P-101", patientName: "Alice Hamilton", doctorName: "Dr. Aris", status: "Final", value: "98.6", type: "General", risk: "Low", date: "2026-02-01" },
  { patientId: "P-102", patientName: "Robert Fox", doctorName: "Dr. Smith", status: "Critical", value: "104.2", type: "Cardiac", risk: "High", date: "2026-02-02" },
];

// RETRIEVAL: Updated with Filter Support (Requirement: Retrieval API)
app.get('/api/results', (req, res) => {
  const { status, doctor, type } = req.query; // Captures ?status=Critical etc.
  let filteredResults = [...diagnosticData];

  // 1. Filter by Status (e.g., /api/results?status=Critical)
  if (status) {
    filteredResults = filteredResults.filter(d => 
      d.status.toLowerCase() === status.toLowerCase()
    );
  }

  // 2. Filter by Doctor (e.g., /api/results?doctor=Aris)
  if (doctor) {
    filteredResults = filteredResults.filter(d => 
      d.doctorName.toLowerCase().includes(doctor.toLowerCase())
    );
  }

  // 3. Filter by Type (e.g., /api/results?type=Radiology)
  if (type) {
    filteredResults = filteredResults.filter(d => 
      d.type.toLowerCase() === type.toLowerCase()
    );
  }

  res.json(filteredResults);
});

// BULK INGESTION & PROCESSOR
app.post('/api/results', (req, res) => {
  const incomingData = req.body;
  const entries = Array.isArray(incomingData) ? incomingData : [incomingData];

  for (let entry of entries) {
    if (!entry.patientName || !entry.patientId) {
      return res.status(400).json({ message: "Missing required fields" });
    }
  }

  entries.forEach(newEntry => {
    const formattedEntry = {
      ...newEntry,
      doctorName: newEntry.doctorName || "Dr. Unassigned", // Satisfies Doctor requirement
      status: newEntry.status || "Pending",
      date: new Date().toISOString().split('T')[0]
    };
    
    diagnosticData.push(formattedEntry);

    // THE PROCESSOR: Automatic transition from Pending -> Final (Requirement: The Processor)
    if (formattedEntry.status === "Pending") {
      setTimeout(() => {
        const found = diagnosticData.find(d => d.patientId === formattedEntry.patientId && d.status === "Pending");
        if (found) {
          found.status = Math.random() > 0.8 ? "Critical" : "Final";
          console.log(`[ORCHESTRATOR] Processing Complete: ${found.patientId}`);
        }
      }, 10000); 
    }
  });
  
  res.status(201).json({ message: "Data Ingested", count: entries.length });
});

app.listen(PORT, () => {
  console.log(`🚀 ORCHESTRATOR BACKEND: http://localhost:${PORT}`);
});