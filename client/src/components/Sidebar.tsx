import Link from 'next/link';

const Sidebar = () => {
  // Updated path for Patient Data to '/' to prevent 404
  const menu = [
    { name: 'Dashboard', icon: '💎', path: '/' },
    { name: 'Analysis Lab', icon: '🧪', path: '/lab' },
    { name: 'Patient Data', icon: '📂', path: '/' }, 
    { name: 'System Health', icon: '🛡️', path: '/logs' },
  ];

  return (
    <aside className="w-72 h-screen bg-white/70 backdrop-blur-xl border-r border-slate-200 flex flex-col">
      <div className="p-8 pb-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-200">D</div>
          <span className="text-xl font-black text-slate-900 tracking-tighter">ORCHESTRATOR</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menu.map((item) => (
          <Link 
            key={item.name} 
            href={item.path} 
            className="flex items-center gap-4 px-5 py-3.5 rounded-2xl text-sm font-bold transition-all text-slate-500 hover:bg-slate-50 hover:text-blue-600 group"
          >
            <span className="opacity-70 group-hover:opacity-100">{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="p-6">
        <div className="bg-slate-900 rounded-[2rem] p-6 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Lead Engineer</p>
            <p className="text-sm font-bold">Aspire 7</p>
          </div>
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-blue-500/20 rounded-full blur-2xl"></div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;