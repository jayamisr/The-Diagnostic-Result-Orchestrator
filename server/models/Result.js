const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  patientId: String,
  patientName: String,
  value: String,
  status: { type: String, default: 'Pending' },
  type: { type: String, default: 'General' },
  doctorName: { type: String, default: 'Dr. System Alpha' },
  date: { type: Date, default: Date.now }
}, { strict: false }); // 'strict: false' allows any data to come in

module.exports = mongoose.model('Result', resultSchema);