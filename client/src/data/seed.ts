// src/data/seed.ts

export type Status = 'Critical' | 'Processing' | 'Completed' | 'Pending';
export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export interface DiagnosticResult {
  id: string;
  patientName: string;
  patientId: string;
  type: string;
  status: Status;
  risk: RiskLevel;
  date: string;
  value: string;
}

export const diagnosticData: DiagnosticResult[] = [
  { id: "RES-9042", patientName: "Alice Hamilton", patientId: "P-102", type: "Hematology", status: "Critical", risk: "High", date: "2026-02-03", value: "HB 8.2 g/dL" },
  { id: "RES-9043", patientName: "Robert Chen", patientId: "P-105", type: "Neurology", status: "Processing", risk: "Low", date: "2026-02-03", value: "In Progress" },
  { id: "RES-9044", patientName: "Sarah Miller", patientId: "P-108", type: "Oncology", status: "Completed", risk: "Medium", date: "2026-02-02", value: "Stable" },
  { id: "RES-9045", patientName: "James Wilson", patientId: "P-110", type: "Cardiology", status: "Pending", risk: "Critical", date: "2026-02-03", value: "Awaiting Triage" },
  { id: "RES-9046", patientName: "Elena Rodriguez", patientId: "P-115", type: "Hematology", status: "Completed", risk: "Low", date: "2026-02-01", value: "Normal" },
];