import { useState } from 'react';
import { ChevronRight, ChevronLeft, Plus, X, Check, ArrowLeftRight } from 'lucide-react';
import { SHIFTS, SHIFT_TYPES, TEAM_ON_SHIFT, EXCHANGE_REASONS } from '../../data/shifts.js';

const MONTH_NAMES = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
const DAY_NAMES = ['א\'', 'ב\'', 'ג\'', 'ד\'', 'ה\'', 'ו\'', 'ש\''];

function ShiftBadge({ shift, compact }) {
  if (!shift) return <div className="text-slate-600 text-xs">–</div>;
  return (
    <div className={`${shift.bg} ${shift.text} text-xs rounded-md px-1.5 py-0.5 font-medium`}>
      {compact ? shift.label[0] : shift.label}
    </div>
  );
}

function ShiftDetail({ day, shift, onClose, onRequestSwap }) {
  if (!shift) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative glass rounded-2xl p-6 w-full max-w-sm animate-[slideUp_0.3s_ease-out]"
        onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-white font-bold text-lg">משמרת {day}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
            <div className={`w-10 h-10 rounded-xl ${shift.bg} flex items-center justify-center`}>
              <span className={shift.text + ' font-bold text-sm'}>{shift.label[0]}</span>
            </div>
            <div>
              <div className="text-white font-semibold">{shift.label}</div>
              <div className="text-slate-400 text-sm">{shift.hours || 'יום חופש'}</div>
            </div>
          </div>
          {shift.hours && (
            <div>
              <div className="text-slate-400 text-xs mb-2">צוות במשמרת</div>
              <div className="space-y-2">
                {TEAM_ON_SHIFT.slice(0, 3).map((m, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                      style={{ background: m.color }}>
                      {m.initials[0]}
                    </div>
                    <span className="text-white text-xs">{m.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => { onRequestSwap(); onClose(); }}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-sky-500/20 text-sky-400 hover:bg-sky-500/30 transition-colors text-sm font-medium"
            >
              <ArrowLeftRight size={14} />
              בקש החלפה
            </button>
            <button onClick={onClose}
              className="py-2.5 px-4 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors text-sm">
              סגור
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SwapRequestForm({ onClose, onSubmit }) {
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onSubmit();
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative glass rounded-2xl p-6 w-full max-w-md animate-[slideUp_0.3s_ease-out]"
        onClick={(e) => e.stopPropagation()}>
        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
              <Check size={32} className="text-emerald-400" />
            </div>
            <div className="text-white font-bold text-lg mb-2">הבקשה נשלחה!</div>
            <div className="text-slate-400 text-sm">המנהל יאשר בהקדם</div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-white font-bold text-lg">בקשת החלפת משמרת</h3>
              <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-slate-400 text-xs mb-2">סיבת הבקשה</label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="input-field text-right"
                  required
                >
                  <option value="">בחר סיבה</option>
                  {EXCHANGE_REASONS.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-2">הערה (אופציונלי)</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="פרטים נוספים..."
                  className="input-field text-right resize-none h-24"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary flex-1">שלח בקשה</button>
                <button type="button" onClick={onClose} className="btn-ghost flex-1">ביטול</button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default function ShiftsPage({ user }) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [view, setView] = useState('month');
  const [selectedDay, setSelectedDay] = useState(null);
  const [showSwapForm, setShowSwapForm] = useState(false);
  const [toast, setToast] = useState(null);

  const shifts = SHIFTS[user.role] || SHIFTS.doctor;
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  // Build calendar grid
  const cells = [];
  for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const isToday = (d) => {
    return d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  };

  return (
    <div className="space-y-6 animate-[fadeIn_0.4s_ease-out]">

      {/* Toast */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-emerald-500 text-white px-6 py-3 rounded-2xl shadow-lg flex items-center gap-2 animate-[slideUp_0.3s_ease-out]">
          <Check size={16} />
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">ניהול משמרות</h1>
        <button
          onClick={() => setShowSwapForm(true)}
          className="btn-primary flex items-center gap-2 text-sm py-2"
        >
          <Plus size={16} />
          בקש החלפה
        </button>
      </div>

      {/* View Tabs */}
      <div className="flex gap-2">
        {[{ id: 'week', label: 'שבועי' }, { id: 'month', label: 'חודשי' }].map((v) => (
          <button
            key={v.id}
            onClick={() => setView(v.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
              ${view === v.id ? 'gradient-primary text-white' : 'glass text-slate-400 hover:text-white'}`}
          >
            {v.label}
          </button>
        ))}
      </div>

      {/* Calendar */}
      <div className="glass rounded-2xl p-5">
        {/* Nav */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={prevMonth} className="w-9 h-9 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-white transition-colors">
            <ChevronRight size={18} />
          </button>
          <h2 className="text-white font-bold text-lg">
            {MONTH_NAMES[month]} {year}
          </h2>
          <button onClick={nextMonth} className="w-9 h-9 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-white transition-colors">
            <ChevronLeft size={18} />
          </button>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 mb-2">
          {DAY_NAMES.map((d) => (
            <div key={d} className="text-center text-slate-500 text-xs py-2 font-medium">{d}</div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            if (!day) return <div key={i} />;
            const shift = shifts[day];
            const today_ = isToday(day);
            return (
              <button
                key={i}
                onClick={() => setSelectedDay(day)}
                className={`p-1.5 rounded-xl text-center transition-all hover:bg-white/10 min-h-[4rem]
                  ${today_ ? 'ring-2 ring-sky-500' : ''}
                  ${selectedDay === day ? 'bg-white/10' : ''}`}
              >
                <div className={`text-xs mb-1 font-bold ${today_ ? 'text-sky-400' : 'text-white'}`}>{day}</div>
                <ShiftBadge shift={shift} compact={true} />
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex gap-4 mt-5 pt-4 border-t border-white/10 flex-wrap">
          {Object.values(SHIFT_TYPES).map((s) => (
            <div key={s.label} className="flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded ${s.bg}`} />
              <span className="text-slate-400 text-xs">{s.label}{s.hours ? ` (${s.hours})` : ''}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Modals */}
      {selectedDay && shifts[selectedDay] && (
        <ShiftDetail
          day={`${selectedDay}/${month + 1}`}
          shift={shifts[selectedDay]}
          onClose={() => setSelectedDay(null)}
          onRequestSwap={() => setShowSwapForm(true)}
        />
      )}

      {showSwapForm && (
        <SwapRequestForm
          onClose={() => setShowSwapForm(false)}
          onSubmit={() => showToast('בקשת החלפה נשלחה בהצלחה!')}
        />
      )}
    </div>
  );
}
