import { useState } from 'react';
import { Users, CheckSquare, AlertTriangle, Clock, TrendingUp, BookOpen, Lightbulb } from 'lucide-react';

const PATIENTS = [
  { id: 1, name: 'דוד מזרחי', age: 67, status: 'stable', statusLabel: 'יציב', lastAction: 'בדיקת דם', room: '201א', priority: 'normal' },
  { id: 2, name: 'רחל כהן', age: 54, status: 'critical', statusLabel: 'קריטי', lastAction: 'מעקב לחץ דם', room: '205', priority: 'high' },
  { id: 3, name: 'אברהם לוי', age: 72, status: 'improving', statusLabel: 'משתפר', lastAction: 'עדכון טיפול', room: '203', priority: 'medium' },
  { id: 4, name: 'מרים שמש', age: 45, status: 'stable', statusLabel: 'יציב', lastAction: 'ביקור רופא', room: '207', priority: 'normal' },
  { id: 5, name: 'יוסף גרין', age: 81, status: 'monitoring', statusLabel: 'מעקב', lastAction: 'אק"ג', room: '202', priority: 'medium' },
];

const CME_COURSES = [
  { id: 1, name: 'עדכון קרדיולוגיה 2025', progress: 75, deadline: '30.06.2025' },
  { id: 2, name: 'פרוטוקול סטרוק חדש', progress: 45, deadline: '15.05.2025' },
  { id: 3, name: 'הכשרת ACLS', progress: 100, deadline: 'הושלם', completed: true },
];

const STATUS_COLORS = {
  stable: 'badge-green',
  critical: 'badge-red',
  improving: 'badge-blue',
  monitoring: 'badge-yellow',
};

export default function DoctorDashboard({ user, onNavigate }) {
  const today = new Date();
  const dayNames = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  const monthNames = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];

  return (
    <div className="space-y-6 animate-[fadeIn_0.4s_ease-out]">

      {/* Welcome Banner */}
      <div className="glass rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-full bg-gradient-to-r from-sky-500/10 to-transparent pointer-events-none" />
        <div className="relative">
          <h1 className="text-2xl font-bold text-white mb-1">
            בוקר טוב, {user.name} 👋
          </h1>
          <p className="text-slate-400">
            {dayNames[today.getDay()]}, {today.getDate()} {monthNames[today.getMonth()]} {today.getFullYear()}
          </p>
        </div>
        <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden md:block">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sky-400/20 to-cyan-500/20 flex items-center justify-center border border-sky-400/30">
            <span className="text-3xl">🩺</span>
          </div>
        </div>
      </div>

      {/* Today's Shift Card */}
      <div className="glass rounded-2xl p-5 border border-sky-500/20 bg-sky-500/5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-slate-400 text-sm flex items-center gap-2">
            <Clock size={14} />
            משמרת היום
          </span>
          <span className="badge badge-blue">בוקר</span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <div className="text-white text-2xl font-bold">07:00 – 15:00</div>
            <div className="text-slate-400 text-sm mt-1">{user.department} • מיטות 201-210</div>
          </div>
          <div className="text-left text-sm text-slate-400">
            <div>ד"ר יוסי מועלם</div>
            <div>כרמלה שמש (מזכירה)</div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KPICard
          icon={Users}
          label="חולים פעילים"
          value="5"
          sub="2 בניטור מוגבר"
          color="text-sky-400"
          bg="bg-sky-500/10"
        />
        <KPICard
          icon={CheckSquare}
          label="משימות פתוחות"
          value="8"
          sub="3 דחופות"
          color="text-amber-400"
          bg="bg-amber-500/10"
        />
        <KPICard
          icon={AlertTriangle}
          label="התראות"
          value="2"
          sub="מעקב נדרש"
          color="text-red-400"
          bg="bg-red-500/10"
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Patients List */}
        <div className="lg:col-span-2 glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">חולים במשמרת</h2>
            <span className="text-slate-400 text-xs">{PATIENTS.length} חולים</span>
          </div>
          <div className="space-y-3">
            {PATIENTS.map((patient) => (
              <div key={patient.id}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-white text-xs font-bold">
                    {patient.name[0]}
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">{patient.name}</div>
                    <div className="text-slate-400 text-xs">גיל {patient.age} • חדר {patient.room}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-left">
                  <div className="text-slate-400 text-xs hidden sm:block">{patient.lastAction}</div>
                  <span className={`badge ${STATUS_COLORS[patient.status]}`}>{patient.statusLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">

          {/* CME Courses */}
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={16} className="text-sky-400" />
              <h2 className="text-white font-semibold text-sm">קורסי CME</h2>
            </div>
            <div className="space-y-3">
              {CME_COURSES.map((course) => (
                <div key={course.id}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white text-xs">{course.name}</span>
                    <span className={`text-xs ${course.completed ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {course.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-500 ${course.completed ? 'bg-emerald-400' : 'bg-sky-400'}`}
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  {!course.completed && (
                    <div className="text-slate-500 text-xs mt-1">עד {course.deadline}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* AI Tip */}
          <div className="glass rounded-2xl p-5 border border-amber-500/20 bg-amber-500/5">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb size={16} className="text-amber-400" />
              <span className="text-amber-400 text-sm font-semibold">המלצת AI היום</span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              עדכון פרוטוקול ACS 2025: מחקרים חדשים מצביעים על יעילות גבוהה יותר של
              P2Y12 inhibitors בשילוב עם אספירין דוז נמוך. בדוק את הפרוטוקול המעודכן.
            </p>
            <button
              onClick={() => onNavigate('protocols')}
              className="mt-3 text-amber-400 text-xs hover:text-amber-300 flex items-center gap-1"
            >
              <TrendingUp size={12} />
              לפרוטוקול המלא
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function KPICard({ icon: Icon, label, value, sub, color, bg }) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
          <Icon size={20} className={color} />
        </div>
      </div>
      <div className={`text-3xl font-bold ${color} mb-1`}>{value}</div>
      <div className="text-white text-sm font-medium">{label}</div>
      <div className="text-slate-500 text-xs mt-1">{sub}</div>
    </div>
  );
}
