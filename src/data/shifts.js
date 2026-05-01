const today = new Date();
const year = today.getFullYear();
const month = today.getMonth();

const makeDate = (day) => new Date(year, month, day);

const SHIFT_TYPES = {
  morning: { label: 'בוקר', color: '#0EA5E9', bg: 'bg-sky-500/20', text: 'text-sky-400', hours: '07:00–15:00' },
  evening: { label: 'ערב', color: '#8B5CF6', bg: 'bg-purple-500/20', text: 'text-purple-400', hours: '15:00–23:00' },
  night: { label: 'לילה', color: '#1E293B', bg: 'bg-slate-700/50', text: 'text-slate-300', hours: '23:00–07:00' },
  off: { label: 'חופש', color: '#64748B', bg: 'bg-slate-600/20', text: 'text-slate-400', hours: '' },
};

export { SHIFT_TYPES };

const generateShifts = (userId) => {
  const shifts = {};
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const patternMap = {
    doctor: ['morning', 'morning', 'evening', 'off', 'morning', 'off', 'off'],
    nurse: ['evening', 'evening', 'off', 'morning', 'morning', 'night', 'off'],
    manager: ['morning', 'morning', 'morning', 'off', 'morning', 'off', 'off'],
    hr: ['morning', 'morning', 'morning', 'morning', 'morning', 'off', 'off'],
  };
  const pattern = patternMap[userId] || patternMap.doctor;

  for (let d = 1; d <= daysInMonth; d++) {
    const dayOfWeek = new Date(year, month, d).getDay();
    shifts[d] = SHIFT_TYPES[pattern[dayOfWeek]];
  }
  return shifts;
};

export const SHIFTS = {
  doctor: generateShifts('doctor'),
  nurse: generateShifts('nurse'),
  manager: generateShifts('manager'),
  hr: generateShifts('hr'),
};

export const TEAM_ON_SHIFT = [
  { name: 'ד"ר יוסי מועלם', role: 'רופא', initials: 'ימ', color: '#EF4444' },
  { name: 'כרמלה שמש', role: 'מזכירה', initials: 'כש', color: '#7C3AED' },
  { name: 'גל בן-דוד', role: 'פיזיותרפיסט', initials: 'גב', color: '#D97706' },
  { name: 'נועה לוי', role: 'אחות', initials: 'נל', color: '#10B981' },
];

export const EXCHANGE_REASONS = [
  'מחויבות משפחתית',
  'אירוע מיוחד',
  'בעיה רפואית',
  'לימודים/קורס',
  'נסיעה לחו"ל',
  'אחר',
];
