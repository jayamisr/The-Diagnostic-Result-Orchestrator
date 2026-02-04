const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 1. MIDDLEWARE (The CORS fix is here!)
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(express.json());

// 2. MONGODB CONNECTION
const MONGO_URI = "mongodb+srv://Jaya074:orchestrator123@cluster0.7w6gslr.mongodb.net/orchestrator?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas (Cloud)'))
  .catch(err => console.error('❌ DB Connection Error:', err));

// 3. DATA MODEL
const ResultSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  patientId: { type: String, required: true },
  type: { type: String, required: true },
  status: { type: String, required: true },
  risk: { type: String, required: true },
  value: { type: String },
  date: { type: Date, default: Date.now }
});

const Result = mongoose.model('Result', ResultSchema);

// 4. API ROUTES
// GET: Fetch all results
app.get('/api/results', async (req, res) => {
  try {
    const data = await Result.find().sort({ date: -1 });
    console.log(`📡 Sending ${data.length} reports to dashboard`);
    res.json(data);
  } catch (err) {
    console.error("Error fetching results:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET: Health Check
app.get('/', (req, res) => {
  res.send('Orchestrator API is Live and Running...');
});

// 5. START SERVER
const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});