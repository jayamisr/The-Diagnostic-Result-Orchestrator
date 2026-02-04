export default function LogsPage() {
  return (
    <div className="p-10 space-y-8">
      <header>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">System Logs</h1>
        <p className="text-slate-500 font-medium">Real-time background process and node monitoring.</p>
      </header>

      <div className="bg-slate-950 rounded-[2rem] p-8 font-mono text-sm text-blue-400/80 shadow-2xl overflow-hidden border border-slate-800">
        <div className="space-y-2">
          <p><span className="text-emerald-500">[OK]</span> Node-Alpha-12 initialized successfully.</p>
          <p><span className="text-blue-500">[INFO]</span> Syncing data with local Orchestrator stream...</p>
          <p><span className="text-amber-500">[WARN]</span> Latency spike detected in Hematology module (14ms).</p>
          <p><span className="text-emerald-500">[OK]</span> Patient ID P-102 analysis complete.</p>
          <p className="animate-pulse text-white">_</p>
        </div>
      </div>
    </div>
  );
}