import { useState } from 'react';
import { Search, X, Mail, Phone, MessageCircle, Calendar } from 'lucide-react';
import { EMPLOYEES, DEPARTMENTS } from '../../data/employees.js';

function EmployeeCard({ emp, onClick }) {
  return (
    <button
      onClick={() => onClick(emp)}
      className="glass rounded-2xl p-5 text-right hover:bg-white/10 transition-all duration-200 active:scale-95 w-full"
    >
      <div className="flex items-center gap-4">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 text-lg"
          style={{ background: emp.color }}
        >
          {emp.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white font-semibold truncate">{emp.name}</div>
          <div className="text-slate-400 text-sm truncate">{emp.role}</div>
          <div className="text-slate-500 text-xs">{emp.department}</div>
        </div>
        <div className="flex-shrink-0">
          <div className={`w-2.5 h-2.5 rounded-full ${emp.status === 'active' ? 'bg-emerald-400' : 'bg-slate-600'}`}
            title={emp.status === 'active' ? 'נוכח' : 'לא נוכח'} />
        </div>
      </div>
    </button>
  );
}

function EmployeeProfile({ emp, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="relative glass rounded-2xl w-full max-w-md animate-[slideUp_0.3s_ease-out]"
        onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <button onClick={onClose} className="text-slate-400 hover:text-white w-9 h-9 rounded-xl glass flex items-center justify-center">
              <X size={18} />
            </button>
            <span className={`badge ${emp.status === 'active' ? 'badge-green' : 'badge-red'}`}>
              {emp.status === 'active' ? 'נוכח' : 'לא נוכח'}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold text-2xl flex-shrink-0"
              style={{ background: emp.color }}
            >
              {emp.initials}
            </div>
            <div>
              <h2 className="text-white font-bold text-xl">{emp.name}</h2>
              <div className="text-slate-400">{emp.role}</div>
              <div className="text-slate-500 text-sm">{emp.department}</div>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 space-y-4">
          <InfoRow label="מנהל ישיר" value={emp.manager} />
          <InfoRow label="שעות פעילות" value={emp.hours} />
          <InfoRow label="שלוחה פנימית" value={emp.internal} />

          <div className="border-t border-white/10 pt-4 space-y-3">
            <ContactRow icon={Mail} label={emp.email} href={`mailto:${emp.email}`} />
            <ContactRow icon={Phone} label={emp.phone} href={`tel:${emp.phone}`} />
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 pt-0 grid grid-cols-3 gap-3">
          <ActionBtn icon={Mail} label="מייל" color="bg-sky-500/20 text-sky-400" />
          <ActionBtn icon={MessageCircle} label="הודעה" color="bg-emerald-500/20 text-emerald-400" />
          <ActionBtn icon={Calendar} label="פגישה" color="bg-purple-500/20 text-purple-400" />
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-500 text-sm">{label}</span>
      <span className="text-white text-sm font-medium">{value}</span>
    </div>
  );
}

function ContactRow({ icon: Icon, label, href }) {
  return (
    <a href={href} className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
      <Icon size={16} className="text-slate-500 flex-shrink-0" />
      <span className="text-sm">{label}</span>
    </a>
  );
}

function ActionBtn({ icon: Icon, label, color }) {
  return (
    <button className={`flex flex-col items-center gap-1.5 p-3 rounded-xl ${color} hover:opacity-80 transition-opacity`}>
      <Icon size={18} />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}

export default function DirectoryPage() {
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('כל המחלקות');
  const [statusFilter, setStatusFilter] = useState('הכל');
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const filtered = EMPLOYEES.filter((e) => {
    const matchSearch = !search || e.name.includes(search) || e.role.includes(search) || e.department.includes(search);
    const matchDept = selectedDept === 'כל המחלקות' || e.department === selectedDept;
    const matchStatus = statusFilter === 'הכל' || (statusFilter === 'נוכח' ? e.status === 'active' : e.status !== 'active');
    return matchSearch && matchDept && matchStatus;
  });

  return (
    <div className="space-y-6 animate-[fadeIn_0.4s_ease-out]">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">ספריית עובדים</h1>
        <span className="badge badge-blue">{filtered.length} עובדים</span>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="חפש עובד לפי שם, תפקיד או מחלקה..."
          className="input-field text-right pr-12 py-4"
        />
        {search && (
          <button onClick={() => setSearch('')} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
            <X size={16} />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {['הכל', 'נוכח', 'לא נוכח'].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all
              ${statusFilter === s ? 'gradient-primary text-white' : 'glass text-slate-400 hover:text-white'}`}
          >
            {s}
          </button>
        ))}
        <div className="h-6 w-px bg-white/10 self-center" />
        <select
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className="glass text-slate-300 text-xs rounded-xl px-3 py-1.5 border-0 outline-none"
        >
          {DEPARTMENTS.map((d) => (
            <option key={d} value={d} className="bg-slate-800">{d}</option>
          ))}
        </select>
      </div>

      {/* Employee Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((emp) => (
            <EmployeeCard key={emp.id} emp={emp} onClick={setSelectedEmployee} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">👥</div>
          <div className="text-white font-semibold mb-2">לא נמצאו עובדים</div>
          <div className="text-slate-400 text-sm">נסה חיפוש אחר</div>
        </div>
      )}

      {/* Profile Modal */}
      {selectedEmployee && (
        <EmployeeProfile
          emp={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      )}
    </div>
  );
}
