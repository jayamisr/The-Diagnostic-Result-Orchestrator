const axios = require('axios');

// Sample bulk data representing a batch from a diagnostic machine
const bulkData = [
  { patientId: "P-101", patientName: "Jaya Sharma", value: "98.6°F", type: "Vitals" },
  { patientId: "P-102", patientName: "Rahul Verma", value: "140/90", type: "Vitals" },
  { patientId: "P-103", patientName: "Sneha Kapur", value: "6.2%", type: "Hematology" },
  { patientId: "P-104", patientName: "Amit Singh", value: "Clear", type: "Radiology" },
  { patientId: "P-105", patientName: "Priya Das", value: "110 mg/dL", type: "General" }
];

async function triggerBulkIngestion() {
  console.log("🚀 Initializing Bulk Ingestion to Orchestrator...");
  try {
    const response = await axios.post('http://127.0.0.1:5000/api/results', bulkData);
    console.log("✅ Success:", response.data.message);
    console.log(`📊 Total Records Ingested: ${response.data.count}`);
    console.log("⏳ Wait 15 seconds to see them transition from 'Pending' to 'Final' on your dashboard.");
  } catch (error) {
    console.error("❌ Ingestion Failed:", error.response ? error.response.data : error.message);
  }
}

triggerBulkIngestion();