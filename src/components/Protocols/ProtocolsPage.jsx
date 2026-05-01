import { useState } from 'react';
import { Search, ChevronRight, X, Check, Bookmark, Share2, Printer, AlertTriangle } from 'lucide-react';
import { PROTOCOLS, URGENCY_LABELS, URGENCY_COLORS } from '../../data/protocols.js';

const DEPT_FILTERS = ['הכל', 'כל המחלקות', 'נוירולוגיה, מיון', 'גסטרו, מיון', 'קרדיולוגיה, מיון'];
const TYPE_FILTERS = ['הכל', 'חירום', 'נוירולוגי', 'אלרגי-חירום', 'גסטרואנטרולוגי', 'קרדיולוגי'];

function ProtocolCard({ protocol, onClick }) {
  return (
    <button
      onClick={() => onClick(protocol)}
      className="glass rounded-2xl p-5 text-right hover:bg-white/10 transition-all duration-200 active:scale-95 w-full"
    >
      <div className="flex items-start gap-4">
        <div className="text-3xl flex-shrink-0">{protocol.icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <h3 className="text-white font-semibold">{protocol.name}</h3>
            <span className={`badge text-xs ${URGENCY_COLORS[protocol.urgency]}`}>
              {URGENCY_LABELS[protocol.urgency]}
            </span>
          </div>
          <div className="text-slate-400 text-sm mb-3">{protocol.department}</div>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span>⏱ {protocol.time}</span>
            <span>{protocol.steps.length} שלבים</span>
          </div>
        </div>
        <ChevronRight size={18} className="text-slate-500 flex-shrink-0 mt-1 rotate-180" />
      </div>
    </button>
  );
}

function ProtocolDetail({ protocol, onClose }) {
  const [checked, setChecked] = useState({});

  const toggleStep = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checked).filter(Boolean).length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 overflow-y-auto" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="relative glass rounded-2xl w-full max-w-2xl my-4 animate-[slideUp_0.3s_ease-out]"
        onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{protocol.icon}</span>
              <div>
                <h2 className="text-white font-bold text-xl">{protocol.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`badge ${URGENCY_COLORS[protocol.urgency]}`}>
                    {URGENCY_LABELS[protocol.urgency]}
                  </span>
                  <span className="text-slate-400 text-xs">{protocol.department}</span>
                  <span className="text-slate-500 text-xs">⏱ {protocol.time}</span>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white w-9 h-9 rounded-xl glass flex items-center justify-center">
              <X size={18} />
            </button>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-slate-700 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${(completedCount / protocol.steps.length) * 100}%` }}
              />
            </div>
            <span className="text-slate-400 text-xs">{completedCount}/{protocol.steps.length}</span>
          </div>
        </div>

        {/* Steps */}
        <div className="p-6 space-y-3">
          {protocol.steps.map((step) => (
            <button
              key={step.id}
              onClick={() => toggleStep(step.id)}
              className={`w-full flex items-start gap-4 p-4 rounded-xl text-right transition-all
                ${checked[step.id] ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-white/5 hover:bg-white/10'}`}
            >
              <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all
                ${checked[step.id] ? 'bg-emerald-500 border-emerald-500' : 'border-slate-600'}`}>
                {checked[step.id] ? (
                  <Check size={14} className="text-white" />
                ) : (
                  <span className="text-slate-400 text-xs font-bold">{step.id}</span>
                )}
              </div>
              <span className={`text-sm leading-relaxed ${checked[step.id] ? 'line-through text-slate-500' : 'text-white'}`}>
                {step.text}
              </span>
            </button>
          ))}
        </div>

        {/* Notes */}
        {protocol.notes?.length > 0 && (
          <div className="px-6 pb-4">
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={14} className="text-amber-400" />
                <span className="text-amber-400 text-sm font-semibold">הערות חשובות</span>
              </div>
              <ul className="space-y-2">
                {protocol.notes.map((note, i) => (
                  <li key={i} className="text-amber-200/80 text-xs flex items-start gap-2">
                    <span className="text-amber-400 mt-0.5">•</span>
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="p-6 pt-2 flex gap-3 border-t border-white/10">
          <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-sky-500/20 text-sky-400 hover:bg-sky-500/30 transition-colors text-sm">
            <Share2 size={14} />
            שלח לצוות
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-colors text-sm">
            <Bookmark size={14} />
            שמור במועדפים
          </button>
          <button className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors text-sm">
            <Printer size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProtocolsPage() {
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('הכל');
  const [selectedType, setSelectedType] = useState('הכל');
  const [selectedProtocol, setSelectedProtocol] = useState(null);

  const filtered = PROTOCOLS.filter((p) => {
    const matchSearch = !search || p.name.includes(search) || p.department.includes(search);
    const matchDept = selectedDept === 'הכל' || p.department === selectedDept;
    const matchType = selectedType === 'הכל' || p.type === selectedType;
    return matchSearch && matchDept && matchType;
  });

  return (
    <div className="space-y-6 animate-[fadeIn_0.4s_ease-out]">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">פרוטוקולים רפואיים</h1>
        <span className="badge badge-blue">{filtered.length} פרוטוקולים</span>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="חפש פרוטוקול..."
          className="input-field text-right pr-12 py-4 text-base"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {TYPE_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setSelectedType(f)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all
              ${selectedType === f ? 'gradient-primary text-white' : 'glass text-slate-400 hover:text-white'}`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Protocol Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((protocol) => (
            <ProtocolCard
              key={protocol.id}
              protocol={protocol}
              onClick={setSelectedProtocol}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">🔍</div>
          <div className="text-white font-semibold mb-2">לא נמצאו פרוטוקולים</div>
          <div className="text-slate-400 text-sm">נסה מילת חיפוש אחרת</div>
        </div>
      )}

      {/* Protocol Detail Modal */}
      {selectedProtocol && (
        <ProtocolDetail
          protocol={selectedProtocol}
          onClose={() => setSelectedProtocol(null)}
        />
      )}
    </div>
  );
}
