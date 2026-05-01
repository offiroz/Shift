import { Users, TrendingUp, Clock, AlertTriangle, Check, X } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line,
} from 'recharts';

const LOAD_DATA = [
  { time: '07:00', load: 65 },
  { time: '09:00', load: 82 },
  { time: '11:00', load: 90 },
  { time: '13:00', load: 78 },
  { time: '15:00', load: 95 },
  { time: '17:00', load: 70 },
  { time: '19:00', load: 55 },
  { time: '21:00', load: 45 },
];

const ATTENDANCE_DATA = Array.from({ length: 14 }, (_, i) => ({
  day: `${i + 18}/4`,
  present: Math.floor(Math.random() * 5) + 18,
  expected: 22,
}));

const PENDING_REQUESTS = [
  { id: 1, name: 'נועה לוי', type: 'החלפת משמרת', date: '20.05', urgent: true },
  { id: 2, name: 'גל בן-דוד', type: 'יום חופשה', date: '22.05', urgent: false },
  { id: 3, name: 'כרמלה שמש', type: 'עבודה מהבית', date: '25.05', urgent: false },
  { id: 4, name: 'תמר אדרי', type: 'שינוי משמרת', date: '21.05', urgent: true },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass rounded-xl p-2 text-xs">
        <div className="text-white font-medium">{label}</div>
        <div className="text-sky-400">עומס: {payload[0]?.value}%</div>
      </div>
    );
  }
  return null;
};

export default function ManagerDashboard({ user }) {
  return (
    <div className="space-y-6 animate-[fadeIn_0.4s_ease-out]">

      {/* Welcome */}
      <div className="glass rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-purple-500/5 to-transparent pointer-events-none" />
        <h1 className="text-2xl font-bold text-white mb-1">דשבורד ניהול – {user.department} 👔</h1>
        <p className="text-slate-400 text-sm">שלום, {user.name}. הנה סיכום יומי המחלקה</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard value="22" label="עובדים פעילים" sub="+2 מהחודש שעבר" color="text-sky-400" bg="bg-sky-500/10" icon={Users} />
        <KPICard value="19" label="נוכחות היום" sub="86% נוכחות" color="text-emerald-400" bg="bg-emerald-500/10" icon={TrendingUp} />
        <KPICard value="4" label="בקשות ממתינות" sub="2 דחופות" color="text-amber-400" bg="bg-amber-500/10" icon={Clock} />
        <KPICard value="1" label="אירועים היום" sub="סיור מנהלים 14:00" color="text-purple-400" bg="bg-purple-500/10" icon={AlertTriangle} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Load by Hour */}
        <div className="glass rounded-2xl p-5">
          <h2 className="text-white font-semibold mb-4 text-sm">עומס מחלקה לפי שעה</h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={LOAD_DATA} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" tick={{ fill: '#94A3B8', fontSize: 10 }} />
              <YAxis tick={{ fill: '#94A3B8', fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="load" fill="#0EA5E9" radius={[4, 4, 0, 0]} opacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Attendance Trend */}
        <div className="glass rounded-2xl p-5">
          <h2 className="text-white font-semibold mb-4 text-sm">נוכחות 14 ימים אחרונים</h2>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={ATTENDANCE_DATA} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fill: '#94A3B8', fontSize: 9 }} />
              <YAxis tick={{ fill: '#94A3B8', fontSize: 10 }} domain={[10, 25]} />
              <Tooltip />
              <Line type="monotone" dataKey="present" stroke="#10B981" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="expected" stroke="#475569" strokeWidth={1} strokeDasharray="4 4" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pending Requests */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-semibold">בקשות ממתינות לאישור</h2>
          <span className="badge badge-yellow">{PENDING_REQUESTS.length} ממתינות</span>
        </div>
        <div className="space-y-3">
          {PENDING_REQUESTS.map((req) => (
            <div key={req.id}
              className={`flex items-center justify-between p-4 rounded-xl transition-colors
                ${req.urgent ? 'bg-red-500/10 border border-red-500/20' : 'bg-white/5 hover:bg-white/10'}`}>
              <div className="flex items-center gap-3">
                {req.urgent && (
                  <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                )}
                <div>
                  <div className="text-white text-sm font-medium">{req.name}</div>
                  <div className="text-slate-400 text-xs">{req.type} • {req.date}</div>
                </div>
                {req.urgent && <span className="badge badge-red text-xs">דחוף</span>}
              </div>
              <div className="flex gap-2">
                <button className="w-8 h-8 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 flex items-center justify-center transition-colors">
                  <Check size={14} />
                </button>
                <button className="w-8 h-8 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 flex items-center justify-center transition-colors">
                  <X size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function KPICard({ value, label, sub, color, bg, icon: Icon }) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-3`}>
        <Icon size={20} className={color} />
      </div>
      <div className={`text-3xl font-bold ${color} mb-1`}>{value}</div>
      <div className="text-white text-sm font-medium">{label}</div>
      <div className="text-slate-500 text-xs mt-1">{sub}</div>
    </div>
  );
}
