const mongoose = require('mongoose');
const Result = require('./models/Result');

// WE ARE HARDCODING THIS TO FORCE CLOUD CONNECTION
const MONGO_URI = "mongodb+srv://Jaya074:orchestrator123@cluster0.7w6gslr.mongodb.net/orchestrator?retryWrites=true&w=majority";

const seedDB = async () => {
  try {
    console.log("⏳ Connecting to Atlas Cloud...");
    await mongoose.connect(MONGO_URI);
    console.log("📡 Connected! Clearing old data...");
    await Result.deleteMany({});
    
    const seedData = [
      { patientName: "Alice Hamilton", patientId: "P-102", type: "Hematology", status: "Critical", risk: "High", value: "HB 8.2 g/dL" },
      { patientName: "Robert Chen", patientId: "P-105", type: "Neurology", status: "Processing", risk: "Low", value: "In Progress" },
      { patientName: "Sarah Miller", patientId: "P-108", type: "Oncology", status: "Completed", risk: "Medium", value: "Stable" },
      { patientName: "James Wilson", patientId: "P-110", type: "Cardiology", status: "Pending", risk: "Critical", value: "Awaiting Triage" },
    ];

    await Result.insertMany(seedData);
    console.log("✅ Cloud Database Seeded Successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Seeding Error:", err);
    process.exit(1);
  }
};

seedDB();