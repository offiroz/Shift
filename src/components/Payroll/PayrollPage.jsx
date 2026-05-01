import { useState } from 'react';
import { DollarSign, Umbrella, Car, Clock, Download, Send, MessageCircle, Loader } from 'lucide-react';
import { HR_POLICIES, PAYSLIPS } from '../../data/policies.js';
import { callClaude } from '../../utils/claudeAPI.js';

const TABS = [
  { id: 'payslips', label: 'תלושי שכר', icon: DollarSign },
  { id: 'vacation', label: 'חופשות', icon: Umbrella },
  { id: 'travel', label: 'נסיעות', icon: Car },
  { id: 'faq', label: 'שאלות', icon: MessageCircle },
];

function PayslipItem({ payslip }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
      <div>
        <div className="text-white font-medium">{payslip.month}</div>
        <div className="text-slate-400 text-sm">תאריך תשלום: {payslip.date}</div>
      </div>
      <div className="text-center">
        <div className="text-white font-bold">{payslip.net}</div>
        <div className="text-slate-500 text-xs">נטו</div>
      </div>
      <div className="flex items-center gap-2">
        <span className="badge badge-green">{payslip.status}</span>
        <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-colors">
          <Download size={14} />
        </button>
      </div>
    </div>
  );
}

function VacationTab() {
  const { vacation } = HR_POLICIES;
  const [showRequest, setShowRequest] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="space-y-4">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-emerald-400 text-3xl font-bold">{vacation.remaining_days}</div>
          <div className="text-white text-sm mt-1">ימי חופשה זמינים</div>
          <div className="text-slate-500 text-xs">מתוך {vacation.annual_days} שנתיים</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-sky-400 text-3xl font-bold">{vacation.sick_days - vacation.sick_used}</div>
          <div className="text-white text-sm mt-1">ימי מחלה</div>
          <div className="text-slate-500 text-xs">שנוצלו: {vacation.sick_used}</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="glass rounded-xl p-4">
        <div className="flex justify-between text-xs text-slate-400 mb-2">
          <span>שנוצלו: {vacation.used_days} ימים</span>
          <span>נותרו: {vacation.remaining_days} ימים</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-3">
          <div
            className="h-3 rounded-full bg-emerald-400 transition-all duration-500"
            style={{ width: `${(vacation.used_days / vacation.annual_days) * 100}%` }}
          />
        </div>
      </div>

      {/* Request button */}
      {!showRequest ? (
        <button
          onClick={() => setShowRequest(true)}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          <Umbrella size={16} />
          בקש חופשה
        </button>
      ) : submitted ? (
        <div className="glass rounded-xl p-5 text-center border border-emerald-500/30">
          <div className="text-emerald-400 text-lg font-bold mb-1">✅ הבקשה נשלחה!</div>
          <div className="text-slate-400 text-sm">המנהל יאשר בקרוב</div>
        </div>
      ) : (
        <div className="glass rounded-xl p-5 space-y-4 animate-[slideUp_0.3s_ease-out]">
          <h3 className="text-white font-semibold">בקשת חופשה</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 text-xs mb-2">מתאריך</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)}
                className="input-field text-right" />
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-2">עד תאריך</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)}
                className="input-field text-right" />
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => { if (startDate && endDate) setSubmitted(true); }}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              <Send size={14} />
              שלח בקשה
            </button>
            <button onClick={() => setShowRequest(false)} className="btn-ghost flex-1">ביטול</button>
          </div>
        </div>
      )}

      {/* Policy notes */}
      <div className="glass rounded-xl p-4 space-y-2">
        <div className="text-slate-400 text-xs font-medium mb-2">מדיניות חופשות</div>
        {vacation.rules.map((rule, i) => (
          <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
            <span className="text-sky-400 mt-0.5">•</span>
            {rule}
          </div>
        ))}
      </div>
    </div>
  );
}

function FAQTab({ user }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'שאל אותי כל שאלה על שכר, חופשות, נסיעות ותנאי עבודה.' }
  ]);
  const [loading, setLoading] = useState(false);

  const QUICK_Qs = ['כמה ימי חופשה נשארו', 'מתי משולמת המשכורת', 'החזר נסיעות', 'שעות נוספות'];

  const handleAsk = async (q) => {
    const text = q || input.trim();
    if (!text) return;
    setInput('');
    setMessages((p) => [...p, { role: 'user', content: text }]);
    setLoading(true);
    const answer = await callClaude([{ role: 'user', content: text + ' (שאלת HR/שכר)' }], user.role);
    setMessages((p) => [...p, { role: 'assistant', content: answer }]);
    setLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {QUICK_Qs.map((q) => (
          <button key={q} onClick={() => handleAsk(q)}
            className="glass px-3 py-1.5 rounded-xl text-sky-400 text-xs hover:bg-white/10 transition-colors">
            {q}
          </button>
        ))}
      </div>
      <div className="glass rounded-xl p-4 space-y-3 min-h-48 max-h-80 overflow-y-auto">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs px-4 py-2.5 rounded-xl text-sm ${m.role === 'user'
              ? 'gradient-primary text-white'
              : 'bg-white/10 text-slate-200'}`}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white/10 rounded-xl px-4 py-2.5 flex gap-1">
              {[0, 1, 2].map((i) => (
                <div key={i} className="w-2 h-2 rounded-full bg-sky-400 typing-dot"
                  style={{ '--delay': `${i * 0.2}s` }} />
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="flex gap-2">
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          placeholder="שאל שאלה על שכר..."
          className="input-field flex-1 text-right" />
        <button onClick={() => handleAsk()} className="btn-primary px-4">
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}

export default function PayrollPage({ user }) {
  const [activeTab, setActiveTab] = useState('payslips');

  return (
    <div className="space-y-6 animate-[fadeIn_0.4s_ease-out]">

      {/* Header KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label="שכר אחרון" value={HR_POLICIES.salary.last_salary} sub="נטו אפריל 2025" color="text-emerald-400" />
        <KPICard label="ימי חופשה" value={HR_POLICIES.vacation.remaining_days} sub="זמינים לניצול" color="text-sky-400" />
        <KPICard label="נסיעות" value={`${HR_POLICIES.travel.daily_rate} ₪`} sub="ליום" color="text-purple-400" />
        <KPICard label="שעות נוספות" value={HR_POLICIES.overtime.monthly_hours} sub="שעות החודש" color="text-amber-400" />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all
                ${activeTab === tab.id ? 'gradient-primary text-white' : 'glass text-slate-400 hover:text-white'}`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="glass rounded-2xl p-6">
        {activeTab === 'payslips' && (
          <div className="space-y-3">
            <h2 className="text-white font-semibold mb-4">תלושי שכר</h2>
            {PAYSLIPS.map((p, i) => <PayslipItem key={i} payslip={p} />)}
            <div className="pt-4 border-t border-white/10">
              <div className="text-slate-400 text-xs font-medium mb-3">פירוט שכר אפריל 2025</div>
              <div className="space-y-2">
                {HR_POLICIES.salary.components.map((c, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-emerald-400">{c.amount}</span>
                    <span className="text-slate-300">{c.name}</span>
                  </div>
                ))}
                <div className="border-t border-white/10 pt-2 mt-2">
                  {HR_POLICIES.salary.deductions.map((d, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-red-400">-{d.amount}</span>
                      <span className="text-slate-400">{d.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'vacation' && <VacationTab />}

        {activeTab === 'travel' && (
          <div className="space-y-4">
            <h2 className="text-white font-semibold">נסיעות</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-xl p-4 text-center">
                <div className="text-purple-400 text-2xl font-bold">{HR_POLICIES.travel.daily_rate} ₪</div>
                <div className="text-slate-400 text-sm mt-1">תעריף יומי</div>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <div className="text-purple-400 text-2xl font-bold">{HR_POLICIES.travel.max_monthly} ₪</div>
                <div className="text-slate-400 text-sm mt-1">מקסימום חודשי</div>
              </div>
            </div>
            <div className="space-y-2">
              {HR_POLICIES.travel.rules.map((r, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="text-purple-400 mt-0.5">•</span>
                  {r}
                </div>
              ))}
            </div>
            <button className="btn-primary w-full flex items-center justify-center gap-2">
              <Car size={16} />
              הגש בקשת החזר
            </button>
          </div>
        )}

        {activeTab === 'faq' && <FAQTab user={user} />}
      </div>
    </div>
  );
}

function KPICard({ label, value, sub, color }) {
  return (
    <div className="glass rounded-2xl p-5 text-center">
      <div className={`text-2xl font-bold ${color} mb-1`}>{value}</div>
      <div className="text-white text-sm font-medium">{label}</div>
      <div className="text-slate-500 text-xs mt-1">{sub}</div>
    </div>
  );
}
