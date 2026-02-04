"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';

export default function PatientDetails() {
  // Use React.use to unwrap params if your Next.js version requires it, 
  // or stick to useParams but ensure we handle the string conversion strictly.
  const params = useParams();
  const router = useRouter();
  const [patient, setPatient] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Requirement: Ensure the ID is a clean string for matching
  const patientIdFromUrl = params?.id ? String(params.id) : null;

  useEffect(() => {
    const fetchPatientData = async () => {
      // Get ID directly from the URL path as a fail-safe
      const pathSegments = window.location.pathname.split('/');
      const idFromPath = pathSegments[pathSegments.length - 1];
      
      try {
        setLoading(true);
        const response = await axios.get('http://127.0.0.1:5000/api/results');
        const allData: any[] = response.data; // Added : any[] here

        // Fixes the red line: we tell TS that 'p' can be 'any' type
        const match = allData.find((p: any) => String(p.patientId) === String(idFromPath));

        if (match) {
          setPatient(match);
        } else {
          setPatient(null);
        }
      } catch (err) {
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPatientData();
  }, []);
  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-slate-900 text-blue-400 font-black tracking-widest uppercase">
      De-encrypting File...
    </div>
  );

  if (!patient) return (
    <div className="h-screen flex flex-col items-center justify-center bg-slate-50 p-10 text-center">
      <h2 className="text-3xl font-black text-slate-900 uppercase italic">File Not Found</h2>
      <p className="text-slate-500 mt-2 font-mono">No record matches the ID: {patientIdFromUrl}</p>
      <button 
        onClick={() => router.push('/')} 
        className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-slate-900 transition-all"
      >
        Back to Central Dashboard
      </button>
    </div>
  );

  return (
    <main className="p-10 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-4xl mx-auto bg-white border-2 border-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden">
        {/* HEADER SECTION */}
        <div className="bg-slate-900 p-10 text-white flex justify-between items-start">
          <div>
            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.3em] mb-3">Clinician Review Required</p>
            <h1 className="text-5xl font-black italic uppercase tracking-tighter">{patient.patientName}</h1>
            <p className="font-mono text-slate-400 text-xs mt-3 uppercase">System ID: {patient.patientId}</p>
          </div>
          <div className={`px-6 py-2 rounded-full font-black text-xs uppercase ${
            patient.status === 'Critical' ? 'bg-rose-600 text-white' : 
            patient.status === 'Pending' ? 'bg-amber-500 text-white' : 'bg-emerald-600 text-white'
          }`}>
            {patient.status}
          </div>
        </div>

        {/* DATA GRID */}
        <div className="p-12 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="border-l-4 border-blue-600 pl-4">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Medical Unit</h4>
              <p className="text-xl font-bold text-slate-900">{patient.type}</p>
            </div>
            <div className="border-l-4 border-slate-200 pl-4">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Attending Physician</h4>
              <p className="text-xl font-bold text-slate-900">{patient.doctorName || "Dr. Unassigned"}</p>
            </div>
          </div>

          <div className="bg-slate-50 p-10 rounded-[2rem] border border-slate-200 text-center flex flex-col justify-center">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Laboratory Metric</h4>
            <div className="text-7xl font-black text-slate-900 font-serif">{patient.value}</div>
            <p className="text-[9px] font-bold text-slate-400 mt-6 uppercase tracking-[0.2em]">Validated on {patient.date}</p>
          </div>
        </div>
      </div>
    </main>
  );
}