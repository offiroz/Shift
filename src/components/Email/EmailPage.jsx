import { useState } from 'react';
import { Mail, Send, RefreshCw, ChevronRight, X, Check, Loader } from 'lucide-react';
import { EMPLOYEES } from '../../data/employees.js';
import { generateEmail } from '../../utils/claudeAPI.js';

const PURPOSES = [
  { id: 'request', label: 'בקשה', icon: '📝', color: 'bg-sky-500/20 text-sky-400' },
  { id: 'report', label: 'דיווח', icon: '📊', color: 'bg-purple-500/20 text-purple-400' },
  { id: 'question', label: 'שאלה', icon: '❓', color: 'bg-amber-500/20 text-amber-400' },
  { id: 'complaint', label: 'תלונה', icon: '⚠️', color: 'bg-red-500/20 text-red-400' },
  { id: 'swap', label: 'החלפה', icon: '🔄', color: 'bg-emerald-500/20 text-emerald-400' },
  { id: 'other', label: 'אחר', icon: '✉️', color: 'bg-slate-500/20 text-slate-400' },
];

const TONES = ['רשמי', 'ידידותי', 'אסרטיבי'];

export default function EmailPage({ user }) {
  const [step, setStep] = useState(1);
  const [purpose, setPurpose] = useState('');
  const [recipient, setRecipient] = useState('');
  const [recipientSearch, setRecipientSearch] = useState('');
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [tone, setTone] = useState('רשמי');
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const filteredEmployees = EMPLOYEES.filter(
    (e) => recipientSearch && (e.name.includes(recipientSearch) || e.role.includes(recipientSearch))
  ).slice(0, 5);

  const handleGenerate = async () => {
    setLoading(true);
    setStep(3);
    const email = await generateEmail(
      PURPOSES.find((p) => p.id === purpose)?.label || purpose,
      recipient,
      subject,
      details,
      user.roleLabel
    );
    setGeneratedEmail(email);
    setLoading(false);
  };

  const handleSend = () => {
    setSent(true);
  };

  const reset = () => {
    setStep(1);
    setPurpose('');
    setRecipient('');
    setRecipientSearch('');
    setSubject('');
    setDetails('');
    setGeneratedEmail('');
    setSent(false);
  };

  if (sent) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center animate-[slideUp_0.3s_ease-out]">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-emerald-400" />
          </div>
          <h2 className="text-white font-bold text-2xl mb-2">המייל נשלח!</h2>
          <p className="text-slate-400 mb-6">הודעה נשלחה אל {recipient}</p>
          <button onClick={reset} className="btn-primary">כתוב מייל נוסף</button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-[fadeIn_0.4s_ease-out]">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">נסח מייל AI</h1>
        <div className="flex items-center gap-2 text-slate-400 text-sm">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center gap-1">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                ${step >= s ? 'bg-sky-500 text-white' : 'bg-slate-700 text-slate-500'}`}>
                {s}
              </div>
              {s < 4 && <ChevronRight size={12} className="rotate-180 text-slate-600" />}
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Purpose */}
      {step === 1 && (
        <div className="glass rounded-2xl p-6 animate-[fadeIn_0.3s_ease-out]">
          <h2 className="text-white font-semibold mb-2">בחר מטרת המייל</h2>
          <p className="text-slate-400 text-sm mb-6">AI יתאים את סגנון הכתיבה לפי המטרה</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {PURPOSES.map((p) => (
              <button
                key={p.id}
                onClick={() => { setPurpose(p.id); setStep(2); }}
                className={`p-4 rounded-xl border transition-all text-center
                  ${purpose === p.id
                    ? 'border-sky-500/50 bg-sky-500/10'
                    : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                  }`}
              >
                <div className="text-3xl mb-2">{p.icon}</div>
                <div className={`text-sm font-medium ${p.color.split(' ')[1]}`}>{p.label}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Details */}
      {step === 2 && (
        <div className="glass rounded-2xl p-6 animate-[fadeIn_0.3s_ease-out]">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => setStep(1)} className="text-slate-400 hover:text-white">
              <ChevronRight size={20} />
            </button>
            <h2 className="text-white font-semibold">פרטי המייל</h2>
          </div>
          <div className="space-y-5">
            {/* Recipient */}
            <div>
              <label className="block text-slate-400 text-xs mb-2">אל מי</label>
              <div className="relative">
                <input
                  type="text"
                  value={recipientSearch || recipient}
                  onChange={(e) => { setRecipientSearch(e.target.value); setRecipient(e.target.value); }}
                  placeholder="חפש עובד או הזן שם..."
                  className="input-field text-right"
                />
                {filteredEmployees.length > 0 && (
                  <div className="absolute top-full mt-1 right-0 left-0 glass rounded-xl z-10 overflow-hidden shadow-xl">
                    {filteredEmployees.map((e) => (
                      <button
                        key={e.id}
                        onClick={() => { setRecipient(e.name); setRecipientSearch(''); }}
                        className="w-full flex items-center gap-3 p-3 hover:bg-white/10 text-right"
                      >
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                          style={{ background: e.color }}>
                          {e.initials}
                        </div>
                        <div>
                          <div className="text-white text-sm">{e.name}</div>
                          <div className="text-slate-400 text-xs">{e.role}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-slate-400 text-xs mb-2">נושא</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="נושא קצר וברור"
                className="input-field text-right"
              />
            </div>

            {/* Details */}
            <div>
              <label className="block text-slate-400 text-xs mb-2">פרטים עיקריים</label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="ספר לי מה ברצונך להעביר. AI יהפוך את זה למייל מקצועי..."
                className="input-field text-right resize-none h-32"
              />
            </div>

            {/* Tone */}
            <div>
              <label className="block text-slate-400 text-xs mb-2">טון</label>
              <div className="flex gap-2">
                {TONES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={`flex-1 py-2 rounded-xl text-sm transition-all
                      ${tone === t ? 'gradient-primary text-white' : 'glass text-slate-400 hover:text-white'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!recipient || !subject}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <Mail size={16} />
              צור מייל עם AI
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Generated Email */}
      {step === 3 && (
        <div className="glass rounded-2xl p-6 animate-[fadeIn_0.3s_ease-out]">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => setStep(2)} className="text-slate-400 hover:text-white">
              <ChevronRight size={20} />
            </button>
            <h2 className="text-white font-semibold">המייל שנוצר</h2>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center">
                <Loader size={28} className="text-white animate-spin" />
              </div>
              <div className="text-white font-medium">AI מנסח את המייל...</div>
              <div className="text-slate-400 text-sm">זה ייקח שנייה</div>
            </div>
          ) : (
            <>
              {/* Email Preview */}
              <div className="bg-white/5 rounded-xl p-5 mb-4">
                <div className="border-b border-white/10 pb-3 mb-4 space-y-2 text-sm">
                  <div className="flex gap-3">
                    <span className="text-slate-500 w-8">אל:</span>
                    <span className="text-white">{recipient}</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-slate-500 w-8">מ:</span>
                    <span className="text-white">{user.name}</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-slate-500 w-8">נושא:</span>
                    <span className="text-white">{subject}</span>
                  </div>
                </div>
                <div className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">
                  {generatedEmail}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleGenerate}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass text-slate-300 hover:text-white text-sm transition-colors"
                >
                  <RefreshCw size={14} />
                  צור מחדש
                </button>
                <button
                  onClick={handleSend}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  שלח מייל
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
