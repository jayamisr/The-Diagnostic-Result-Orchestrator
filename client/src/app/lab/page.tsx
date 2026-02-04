'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function LabPage() {
  const router = useRouter();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:5000/api/results');
        setData(response.data || []);
        setLoading(false);
      } catch (err) {
        console.error("Lab Sync Failed:", err);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Filter based on the search bar
  const filteredResults = data.filter(item => 
    (item.patientName || "").toLowerCase().includes(search.toLowerCase()) ||
    (item.patientId || "").toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="p-20 text-center font-black text-slate-300 uppercase tracking-widest">Syncing Lab Node...</div>;

  return (
    <main className="p-10 space-y-8 bg-[#F8FAFC] min-h-screen">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-black text-slate-900 uppercase italic" style={{ fontFamily: 'Arial' }}>
            Analysis <span className="text-blue-600">Lab</span>
          </h1>
          <p className="text-slate-500 font-bold text-[10px] tracking-[0.2em] uppercase mt-1">
            Live Diagnostic Stream // {data.length} Total Records
          </p>
        </div>
        
        <input 
          type="text" 
          placeholder="Filter by Name or ID..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-6 py-2 rounded-full border border-slate-200 bg-white text-xs font-bold w-72 focus:ring-2 focus:ring-blue-600 outline-none shadow-sm"
        />
      </header>

      {/* SYNCED LAB TABLE */}
      <div className="bg-white rounded-[2rem] border-2 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="p-6 text-[11px] font-black uppercase tracking-widest">Patient Dossier</th>
              <th className="p-6 text-[11px] font-black uppercase tracking-widest">Department</th>
              <th className="p-6 text-[11px] font-black uppercase tracking-widest text-center">Status</th>
              <th className="p-6 text-[11px] font-black uppercase tracking-widest text-right">Metric</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-slate-100">
            {filteredResults.map((item, index) => (
              <tr 
                // FIXED: Using patientId + index as a unique key to fix console error
                key={item.patientId || index} 
                // FIXED: Changed to plural '/patients/' to match your folder structure and avoid 404
                onClick={() => router.push(`/patients/${item.patientId}`)}
                className="hover:bg-blue-50/50 cursor-pointer transition-all group"
              >
                <td className="p-6">
                  <div className="font-black text-blue-600 text-[16px] uppercase group-hover:underline" style={{ fontFamily: 'Arial' }}>
                    {item.patientName}
                  </div>
                  <div className="text-[9px] text-slate-400 font-mono font-bold uppercase">UID: {item.patientId}</div>
                </td>
                <td className="p-6 text-[12px] font-black text-slate-500 uppercase">{item.type}</td>
                <td className="p-6 text-center">
                  <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase ${
                    item.status === 'Critical' ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-6 text-right font-black text-slate-900 text-[18px]" style={{ fontFamily: '"Times New Roman"' }}>
                  {item.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredResults.length === 0 && (
          <div className="p-20 text-center text-slate-300 font-black uppercase tracking-widest">No matching dossiers in cloud.</div>
        )}
      </div>
    </main>
  );
}