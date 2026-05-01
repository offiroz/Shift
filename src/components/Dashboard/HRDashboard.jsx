import { UserPlus, Umbrella, FileText, Star, Plus } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const DEPT_DATA = [
  { name: 'פנימית א\'', value: 22, color: '#0EA5E9' },
  { name: 'חדר מיון', value: 18, color: '#10B981' },
  { name: 'כירורגיה', value: 15, color: '#8B5CF6' },
  { name: 'יולדות', value: 12, color: '#EC4899' },
  { name: 'ילדים', value: 10, color: '#F59E0B' },
  { name: 'אחרות', value: 23, color: '#64748B' },
];

const NEW_EMPLOYEES = [
  { name: 'אמיר שמואלי', role: 'רופא מתמחה', dept: 'פנימית א\'', start: '01.05', initials: 'אש', color: '#0EA5E9' },
  { name: 'יפה אזולאי', role: 'אחות', dept: 'יולדות', start: '05.05', initials: 'יא', color: '#EC4899' },
  { name: 'בן גבאי', role: 'פיזיותרפיסט', dept: 'שיקום', start: '10.05', initials: 'בג', color: '#10B981' },
];

const OPEN_REQUESTS = [
  { id: 1, name: 'נועה לוי', type: 'חופשה שנתית', days: '3 ימים', date: '15-17.05', status: 'pending' },
  { id: 2, name: 'גל בן-דוד', type: 'עדכון שכר', note: 'ותק 3 שנים', date: 'מאי 2025', status: 'pending' },
  { id: 3, name: 'שלמה כהן', type: 'חופשת מחלה', days: '5 ימים', date: '12-16.05', status: 'pending' },
];

export default function HRDashboard({ user }) {
  return (
    <div className="space-y-6 animate-[fadeIn_0.4s_ease-out]">

      {/* Welcome */}
      <div className="glass rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-amber-500/5 to-transparent pointer-events-none" />
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">דשבורד HR 👥</h1>
            <p className="text-slate-400 text-sm">שלום, {user.name}. ניהול משאבי אנוש</p>
          </div>
          <button className="btn-primary flex items-center gap-2 text-sm py-2">
            <Plus size={16} />
            עובד חדש
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard value="3" label="עובדים חדשים" sub="הצטרפות החודש" color="text-emerald-400" bg="bg-emerald-500/10" icon={UserPlus} />
        <KPICard value="7" label="חופשות פעילות" sub="עד סוף החודש" color="text-sky-400" bg="bg-sky-500/10" icon={Umbrella} />
        <KPICard value="3" label="בקשות פתוחות" sub="ממתינות לטיפול" color="text-amber-400" bg="bg-amber-500/10" icon={FileText} />
        <KPICard value="4.2" label="שביעות רצון" sub="מתוך 5 (סקר חודשי)" color="text-purple-400" bg="bg-purple-500/10" icon={Star} />
      </div>

      {/* Charts & Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Dept Distribution */}
        <div className="glass rounded-2xl p-5">
          <h2 className="text-white font-semibold mb-4 text-sm">התפלגות עובדים לפי מחלקה</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={DEPT_DATA}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
              >
                {DEPT_DATA.map((entry, index) => (
                  <Cell key={index} fill={entry.color} opacity={0.8} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => [`${value} עובדים`, name]}
                contentStyle={{ background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }}
                labelStyle={{ color: 'white' }}
                itemStyle={{ color: '#94A3B8' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {DEPT_DATA.map((d) => (
              <div key={d.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.color }} />
                <span className="text-slate-400 text-xs truncate">{d.name}</span>
                <span className="text-white text-xs mr-auto font-medium">{d.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* New Employees Timeline */}
        <div className="glass rounded-2xl p-5">
          <h2 className="text-white font-semibold mb-4 text-sm">עובדים מצטרפים החודש</h2>
          <div className="space-y-4">
            {NEW_EMPLOYEES.map((emp, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ background: emp.color }}>
                  {emp.initials}
                </div>
                <div className="flex-1">
                  <div className="text-white text-sm font-medium">{emp.name}</div>
                  <div className="text-slate-400 text-xs">{emp.role} • {emp.dept}</div>
                </div>
                <div className="text-left">
                  <div className="badge badge-green text-xs">{emp.start}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Open Requests */}
          <div className="mt-6">
            <h3 className="text-white font-semibold text-sm mb-3">בקשות לטיפול</h3>
            <div className="space-y-2">
              {OPEN_REQUESTS.map((req) => (
                <div key={req.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <div>
                    <div className="text-white text-xs font-medium">{req.name}</div>
                    <div className="text-slate-400 text-xs">{req.type} • {req.date}</div>
                  </div>
                  <button className="text-sky-400 text-xs hover:text-sky-300">טפל</button>
                </div>
              ))}
            </div>
          </div>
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
