💎 Diagnostic Result Orchestrator (v1.0)
A high-fidelity diagnostic data management system designed for clinical environments. This system handles real-time ingestion, background laboratory processing simulations, and live monitoring of patient diagnostic results.

🚀 Core Features
Backend (Node.js/Express)
Dynamic Data Model: Manages complex relationships between Patients, Attending Doctors, and Diagnostic Metrics.

Bulk Ingestion Engine: Optimized endpoint supporting high-frequency ingestion of single or multiple records simultaneously.

The Processor (Asynchronous Logic): Simulates real-world lab delays. Records ingested as Pending are automatically transitioned to Final or Critical status via a background event loop after a 10-second delay.

Retrieval API: Robust GET endpoint with built-in query support for filtering by status, doctor, or department.

Frontend (Next.js/Tailwind CSS)
Monitoring Dashboard: A professional clinician-facing interface providing a bird's-eye view of total reports and critical alerts.

Real-Time Sync: Automatic UI synchronization that reflects backend status transitions (Pending → Final) without requiring page refreshes.

Patient Dossiers: Dynamic routing (/patients/[id]) providing detailed laboratory metrics for individual patients.

Advanced Filtering: Real-time search and sorting by patient name, ID, or clinician.

🛠️ Tech Stack
Frontend: Next.js 14+, Tailwind CSS, Axios, Lucide Icons.

Backend: Node.js, Express.js, CORS.

📂 Project Structure
Plaintext
diagnostic-result-orchestrator/
├── client/                 # Next.js Frontend
│   └── src/app/
│       ├── page.tsx        # Monitoring Dashboard
│       ├── lab/            # Analysis Lab View
│       └── patients/[id]/  # Individual Patient Dossiers
├── server/                 # Node.js Backend
│   └── server.js           # API & Processing Logic
└── scripts/
    └── bulk_test.js        # Bulk Ingestion Test Script
🏁 Getting Started
1. Start the Orchestrator (Server)
Bash
cd server
npm install express cors
node server.js
Server runs at http://localhost:5000

2. Launch the Dashboard (Client)
Bash
cd client
npm install
npm run dev
Dashboard accessible at http://localhost:3000

3. Run Bulk Ingestion Test
While both the server and client are running, execute the following to simulate 5+ clinical records being ingested simultaneously:

Bash
node scripts/bulk_test.js
📋 System Requirements Compliance
[x] Bulk Ingestion: Supported via POST /api/results.

[x] The Processor: Simulated lab delay and auto-status transition implemented.

[x] Doctor Assignment: Clinicians can be assigned via Modal or Bulk API.

[x] Real-time Updates: Frontend polling implemented at 5-second intervals.

[x] UX/Design: High-contrast professional clinical UI with state-based color coding.

Author : Jaya Mishra 

Testing: Custom Node.js Ingestion Scripts.
