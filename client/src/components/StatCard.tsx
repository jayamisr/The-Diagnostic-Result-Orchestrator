interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  trend: string;
  trendColor: string;
}

const StatCard = ({ title, value, icon, trend, trendColor }: StatCardProps) => {
  return (
    <div className="group relative overflow-hidden bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1">
      {/* Decorative Gradient Blob */}
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-50 border border-slate-100 text-2xl group-hover:scale-110">
            {icon}
          </div>
          <div className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${trendColor} bg-current bg-opacity-10 border border-current border-opacity-20`}>
            {trend}
          </div>
        </div>
        
        <h3 className="text-slate-500 text-xs font-semibold uppercase tracking-widest mb-1">{title}</h3>
        <div className="flex items-baseline gap-2">
          <p className="text-3xl font-black text-slate-900 tracking-tight">{value}</p>
        </div>
      </div>
    </div>
  );
};

export default StatCard;