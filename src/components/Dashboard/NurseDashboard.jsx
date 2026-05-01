import { useState, useEffect } from 'react';
import { Clock, Users, ArrowLeftRight, FileText, CheckCircle } from 'lucide-react';
import { SHIFTS, SHIFT_TYPES, TEAM_ON_SHIFT } from '../../data/shifts.js';

const EXCHANGE_REQUESTS = [
  { id: 1, from: 'תמר אדרי', date: '15.05', shift: 'בוקר', status: 'pending' },
  { id: 2, from: 'ליאת מורד', date: '18.05', shift: 'לילה', status: 'pending' },
];

const QUICK_PROTOCOLS = [
  { id: 'p3', name: 'אנפילקסיס', icon: '⚡' },
  { id: 'p1', name: 'BLS', icon: '❤️' },
  { id: 'p4', name: 'דימום עיכול', icon: '🩸' },
];

export default function NurseDashboard({ user, onNavigate }) {
  const [elapsed, setElapsed] = useState(0);
  const shiftStart = new Date();
  shiftStart.setHours(15, 0, 0, 0);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = Math.max(0, Math.floor((now - shiftStart) / 1000));
      setElapsed(diff > 28800 ? diff % 28800 : diff);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const today = new Date();
  const dayOfWeek = today.getDay();
  const weekDays = ['א\'', 'ב\'', 'ג\'', 'ד\'', 'ה\'', 'ו\'', 'ש\''];
  const shifts = SHIFTS.nurse;

  // Build 7-day week view
  const weekShifts = weekDays.map((day, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() - dayOfWeek + i);
    const d = date.getDate();
    const shift = shifts[d] || SHIFT_TYPES.off;
    return { day, date: d, shift, isToday: i === dayOfWeek };
  });

  return (
    <div className="space-y-6 animate-[fadeIn_0.4s_ease-out]">

      {/* Welcome */}
      <div className="glass rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-emerald-500/5 to-transparent pointer-events-none" />
        <h1 className="text-2xl font-bold text-white mb-1">שלום, {user.firstName} 👋</h1>
        <p className="text-slate-400 text-sm">{user.department} – אחות אחראית</p>
      </div>

      {/* Current Shift Timer */}
      <div className="glass rounded-2xl p-5 border border-emerald-500/20 bg-emerald-500/5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-xs mb-1 flex items-center gap-2">
              <Clock size={12} />
              משמרת נוכחית – ערב
            </div>
            <div className="text-white text-xl font-bold">15:00 – 23:00</div>
            <div className="text-slate-400 text-sm">{user.department}</div>
          </div>
          <div className="text-center">
            <div className="text-emerald-400 text-3xl font-mono font-bold">{formatTime(elapsed)}</div>
            <div className="text-slate-500 text-xs mt-1">זמן במשמרת</div>
          </div>
        </div>
      </div>

      {/* Weekly Schedule */}
      <div className="glass rounded-2xl p-5">
        <h2 className="text-white font-semibold mb-4">לוח משמרות שבועי</h2>
        <div className="grid grid-cols-7 gap-2">
          {weekShifts.map((ws, i) => (
            <div key={i} className={`text-center p-2 rounded-xl transition-all
              ${ws.isToday ? 'ring-2 ring-sky-500/50 bg-sky-500/10' : 'hover:bg-white/5'}`}>
              <div className="text-slate-400 text-xs mb-1">{ws.day}</div>
              <div className="text-white text-sm font-bold mb-2">{ws.date}</div>
              <div className={`text-xs px-1 py-0.5 rounded-md ${ws.shift.bg} ${ws.shift.text}`}>
                {ws.shift.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Exchange Requests */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <ArrowLeftRight size={16} className="text-sky-400" />
            <h2 className="text-white font-semibold text-sm">בקשות החלפה</h2>
            <span className="badge badge-blue mr-auto">{EXCHANGE_REQUESTS.length}</span>
          </div>
          <div className="space-y-3">
            {EXCHANGE_REQUESTS.map((req) => (
              <div key={req.id} className="p-3 rounded-xl bg-white/5">
                <div className="text-white text-xs font-medium">{req.from}</div>
                <div className="text-slate-400 text-xs">{req.date} • {req.shift}</div>
                <div className="flex gap-2 mt-2">
                  <button className="flex-1 py-1 text-xs bg-emerald-500/20 text-emerald-400 rounded-lg hover:bg-emerald-500/30 transition-colors">
                    אשר
                  </button>
                  <button className="flex-1 py-1 text-xs bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors">
                    דחה
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => onNavigate('shifts')}
            className="w-full mt-3 py-2 text-xs text-sky-400 hover:text-sky-300 transition-colors"
          >
            לכל המשמרות →
          </button>
        </div>

        {/* Quick Protocols */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <FileText size={16} className="text-amber-400" />
            <h2 className="text-white font-semibold text-sm">פרוטוקולים מועדפים</h2>
          </div>
          <div className="space-y-2">
            {QUICK_PROTOCOLS.map((p) => (
              <button
                key={p.id}
                onClick={() => onNavigate('protocols')}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-right"
              >
                <span className="text-2xl">{p.icon}</span>
                <span className="text-white text-sm">{p.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Users size={16} className="text-purple-400" />
            <h2 className="text-white font-semibold text-sm">צוות במשמרת</h2>
          </div>
          <div className="space-y-3">
            {TEAM_ON_SHIFT.map((member, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{ background: member.color }}>
                  {member.initials}
                </div>
                <div>
                  <div className="text-white text-xs font-medium">{member.name}</div>
                  <div className="text-slate-400 text-xs">{member.role}</div>
                </div>
                <div className="mr-auto w-2 h-2 rounded-full bg-emerald-400" title="נוכח" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
