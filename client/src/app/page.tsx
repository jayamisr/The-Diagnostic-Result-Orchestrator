"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function Home() {
  const router = useRouter();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAlpha, setIsAlpha] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [search, setSearch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEntry, setNewEntry] = useState({
    patientId: '',
    patientName: '',
    status: 'Stable',
    value: '',
    type: 'General',
    risk: 'Low',
    doctorName: 'Dr. Aris' // Requirement: Added doctor to state
  });

  const fetchData = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:5000/api/results');
      setData(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error("Connection Failed:", err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(); // Initial load

    const autoRefresh = setInterval(() => {
      fetchData();
    }, 5000); 

    const hintInterval = setInterval(() => {
      setShowHint(true);
      setTimeout(() => setShowHint(false), 5000);
    }, 30000);

    return () => {
      clearInterval(autoRefresh);
      clearInterval(hintInterval);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:5000/api/results', newEntry);
      setIsModalOpen(false); 
      setNewEntry({ patientId: '', patientName: '', status: 'Stable', value: '', type: 'General', risk: 'Low', doctorName: 'Dr. Aris' });
      fetchData(); 
    } catch (err) {
      alert("System Authentication Failed.");
    }
  };

  const processedData = [...(data || [])].sort((a, b) => {
    if (isAlpha) return (a.patientName || "").localeCompare(b.patientName || "");
    return new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime();
  });

  const filteredData = processedData.filter(p => 
  (p.patientName || "").toLowerCase().includes(search.toLowerCase()) ||
  (p.patientId || "").toLowerCase().includes(search.toLowerCase()) ||
  (p.doctorName || "").toLowerCase().includes(search.toLowerCase())
);

  if (loading) return (
    <div className="flex h-screen items-center justify-center bg-slate-50">
      <p className="font-light tracking-[0.3em] text-slate-400 animate-pulse uppercase">Syncing Node...</p>
    </div>
  );

  return (
    <main className="p-8 space-y-8 bg-[#F8FAFC] min-h-screen text-slate-900 font-sans">
      
      <header className="flex justify-between items-center border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight uppercase">
            ORCHESTRATOR <span className="font-light text-blue-600">v1.0</span>
          </h1>
          <p className="text-[10px] font-medium text-slate-400 tracking-widest uppercase mt-1 italic">Diagnostic Intelligence Dashboard</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-[0.2em] hover:bg-slate-900 transition-all shadow-lg"
        >
          New Details
        </button>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Reports</p>
          <h3 className="text-2xl font-black text-blue-600">{data.length}</h3>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Critical Alert</p>
          <h3 className="text-2xl font-black text-rose-600">{data.filter(d => d.status === 'Critical').length}</h3>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Cloud Health</p>
          <h3 className="text-2xl font-black text-emerald-600">Active</h3>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Node Sync</p>
          <h3 className="text-2xl font-black text-slate-900">100%</h3>
        </div>
      </section>

      <div className="bg-white rounded-2xl border-2 border-slate-900 shadow-lg overflow-hidden flex flex-col">
        <div className="p-6 border-b-2 border-slate-900 flex flex-col md:flex-row justify-between items-center bg-slate-50 relative gap-4">
          <h2 className="text-lg font-black text-slate-900 uppercase italic tracking-tight">Analysis Lab</h2>
          <div className="flex items-center gap-4">
            <input 
              type="text"
              placeholder="Filter by Patient Name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-6 py-2 rounded-full border border-slate-300 text-[11px] font-bold focus:outline-none w-64 bg-white"
            />
            <button 
              onClick={() => setIsAlpha(!isAlpha)}
              className="px-5 py-2 text-[10px] font-black uppercase tracking-widest rounded-full bg-slate-900 text-white hover:bg-blue-600 transition-colors"
            >
              {isAlpha ? 'Mode: A-Z' : 'Mode: Recent'}
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="p-5 text-[11px] font-black uppercase tracking-widest">Patient Details</th>
                <th className="p-5 text-[11px] font-black uppercase tracking-widest text-center">Category & Status</th>
                <th className="p-5 text-[11px] font-black uppercase tracking-widest text-right">Metric Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((item: any, index: number) => (
                <tr 
                key={item.patientId + index} 
                onClick={() => {
                  window.location.href = `/patients/${item.patientId}`;
                }} 
                className="hover:bg-blue-50/40 transition-colors cursor-pointer group"
                >
                  <td className="p-5">
                    <div className="font-bold text-blue-600 text-[14px] uppercase group-hover:underline">{item.patientName}</div>
                    {/* Requirement: Display assigned doctor in table */}
                    <div className="flex gap-2 items-center mt-0.5">
                      <div className="text-[10px] text-slate-400 font-mono">ID: {item.patientId}</div>
                      <div className="text-[9px] bg-blue-50 text-blue-600 px-1.5 rounded font-bold uppercase">{item.doctorName}</div>
                    </div>
                  </td>
                  <td className="p-5 text-center">
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{item.type || 'General'}</div>
                    <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase ${
                      item.status === 'Critical' ? 'bg-rose-600 text-white' : 
                      item.status === 'Pending' ? 'bg-amber-500 text-white animate-pulse' : 'bg-emerald-600 text-white'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-5 text-right font-bold text-slate-900 text-[16px] font-serif">{item.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[200] p-4">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] border-2 border-slate-900 shadow-2xl overflow-hidden">
            <div className="bg-slate-900 p-6 flex justify-between items-center text-white">
              <h3 className="font-black uppercase tracking-widest text-xs italic">Authorize New Entry</h3>
              <button onClick={() => setIsModalOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="Full Name" className="border-2 border-slate-100 rounded-xl p-3 text-xs font-bold outline-none focus:border-blue-600" 
                  value={newEntry.patientName} onChange={e => setNewEntry({...newEntry, patientName: e.target.value})} />
                <input required placeholder="ID Reference" className="border-2 border-slate-100 rounded-xl p-3 text-xs font-bold outline-none focus:border-blue-600" 
                  value={newEntry.patientId} onChange={e => setNewEntry({...newEntry, patientId: e.target.value})} />
              </div>

              {/* Requirement: Added Attending Doctor dropdown in Modal */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Attending Doctor</label>
                  <select className="w-full border-2 border-slate-100 rounded-xl p-3 text-xs font-bold outline-none bg-white"
                    value={newEntry.doctorName} onChange={e => setNewEntry({...newEntry, doctorName: e.target.value})}>
                    <option value="Dr. Aris">Dr. Aris (Cardiology)</option>
                    <option value="Dr. Smith">Dr. Smith (General)</option>
                    <option value="Dr. Sarah">Dr. Sarah (Neurology)</option>
                    <option value="Dr. Wilson">Dr. Wilson (Radiology)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">System Category</label>
                  <select className="w-full border-2 border-slate-100 rounded-xl p-3 text-xs font-bold outline-none bg-white"
                    value={newEntry.type} onChange={e => setNewEntry({...newEntry, type: e.target.value})}>
                    <option value="General">General</option>
                    <option value="Radiology">Radiology</option>
                    <option value="Hematology">Hematology</option>
                    <option value="Vitals">Vitals</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 items-end">
                <input required placeholder="Metric Value" className="border-2 border-slate-100 rounded-xl p-3 text-xs font-bold outline-none focus:border-blue-600" 
                  value={newEntry.value} onChange={e => setNewEntry({...newEntry, value: e.target.value})} />
                <select className="border-2 border-slate-100 rounded-xl p-3 text-xs font-bold outline-none bg-white"
                  value={newEntry.status} onChange={e => setNewEntry({...newEntry, status: e.target.value})}>
                  <option value="Stable">Stable</option>
                  <option value="Critical">Critical</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>

              <button type="submit" className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl uppercase tracking-[0.2em] text-[10px] hover:bg-blue-600 transition-colors">
                Authorize & Feed Data
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
    );}