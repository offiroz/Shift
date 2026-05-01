import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Mic, Clock, Calendar, Pill, Mail, Search, DollarSign, Loader } from 'lucide-react';
import { callClaude } from '../../utils/claudeAPI.js';

const QUICK_ACTIONS = {
  doctor: [
    { icon: Clock, label: 'סמן כניסה', action: 'clock_in', color: 'bg-sky-500/20 text-sky-400' },
    { icon: Calendar, label: 'בקש החלפה', action: 'shift_swap', color: 'bg-purple-500/20 text-purple-400' },
    { icon: Pill, label: 'פרוטוקול', action: 'protocol', color: 'bg-red-500/20 text-red-400' },
    { icon: Mail, label: 'נסח מייל', action: 'email', color: 'bg-amber-500/20 text-amber-400' },
    { icon: Search, label: 'מצא עובד', action: 'find_employee', color: 'bg-emerald-500/20 text-emerald-400' },
    { icon: DollarSign, label: 'שאלת שכר', action: 'salary', color: 'bg-cyan-500/20 text-cyan-400' },
  ],
  nurse: [
    { icon: Clock, label: 'סמן כניסה', action: 'clock_in', color: 'bg-sky-500/20 text-sky-400' },
    { icon: Calendar, label: 'בקש החלפה', action: 'shift_swap', color: 'bg-purple-500/20 text-purple-400' },
    { icon: Pill, label: 'פרוטוקול', action: 'protocol', color: 'bg-red-500/20 text-red-400' },
    { icon: Mail, label: 'נסח מייל', action: 'email', color: 'bg-amber-500/20 text-amber-400' },
    { icon: Search, label: 'מצא עובד', action: 'find_employee', color: 'bg-emerald-500/20 text-emerald-400' },
    { icon: DollarSign, label: 'שאלת שכר', action: 'salary', color: 'bg-cyan-500/20 text-cyan-400' },
  ],
  manager: [
    { icon: Calendar, label: 'אשר בקשה', action: 'approve_request', color: 'bg-emerald-500/20 text-emerald-400' },
    { icon: Search, label: 'מצא עובד', action: 'find_employee', color: 'bg-sky-500/20 text-sky-400' },
    { icon: Mail, label: 'נסח מייל', action: 'email', color: 'bg-amber-500/20 text-amber-400' },
    { icon: DollarSign, label: 'דוח שכר', action: 'salary', color: 'bg-purple-500/20 text-purple-400' },
    { icon: Clock, label: 'סמן כניסה', action: 'clock_in', color: 'bg-cyan-500/20 text-cyan-400' },
    { icon: Pill, label: 'פרוטוקול', action: 'protocol', color: 'bg-red-500/20 text-red-400' },
  ],
  hr: [
    { icon: Search, label: 'מצא עובד', action: 'find_employee', color: 'bg-sky-500/20 text-sky-400' },
    { icon: DollarSign, label: 'שאלת שכר', action: 'salary', color: 'bg-emerald-500/20 text-emerald-400' },
    { icon: Mail, label: 'נסח מייל', action: 'email', color: 'bg-amber-500/20 text-amber-400' },
    { icon: Calendar, label: 'אשר חופשה', action: 'approve_request', color: 'bg-purple-500/20 text-purple-400' },
    { icon: Clock, label: 'סמן כניסה', action: 'clock_in', color: 'bg-cyan-500/20 text-cyan-400' },
    { icon: Pill, label: 'פרוטוקול', action: 'protocol', color: 'bg-red-500/20 text-red-400' },
  ],
};

const ACTION_MESSAGES = {
  clock_in: 'אנא סמן לי כניסה למשמרת',
  shift_swap: 'אני רוצה לבקש החלפת משמרת',
  protocol: 'הצג לי פרוטוקול החייאה BLS',
  email: 'עזור לי לנסח מייל',
  find_employee: 'מצא עובד לפי שם',
  salary: 'כמה ימי חופשה נשארו לי?',
  approve_request: 'הצג לי בקשות הממתינות לאישורי',
};

const ACTION_RESPONSES = {
  clock_in: `✅ **כניסה למשמרת נרשמה!**\n\nשעת כניסה: **${new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}**\nמשמרת: בוקר 07:00–15:00\nמחלקה: פנימית א'\n\nיום עבודה פורה!`,
  shift_swap: `📅 **בקשת החלפת משמרת**\n\nבחר את המשמרת שתרצה להחליף ואת הסיבה. אני אשלח הודעה לצוות הרלוונטי ולמנהל המחלקה.\n\nלניהול מלא של המשמרות, עבור למסך המשמרות.`,
  protocol: `💊 **פרוטוקול BLS – החייאה בסיסית**\n\n1. וודא בטיחות סביבה\n2. בדוק תגובה (הכה על כתפיים)\n3. קרא לעזרה – הפעל קוד כחול\n4. פתח מעבר אוויר\n5. בדוק נשימה (10 שניות)\n6. **30 לחיצות חזה** (100-120/דקה, עומק 5-6 ס"מ)\n7. 2 נשימות הצלה\n8. חזור על 30:2\n\n⚠️ אל תפסיק לחיצות מעל 10 שניות!`,
  find_employee: `🔍 **חיפוש עובד**\n\nאני יכול לעזור למצוא כל עובד בבית החולים. פשוט ספר לי את השם ואני אמצא את הפרטים המלאים.\n\nלרשימה מלאה, עבור לספריית העובדים.`,
  salary: `💰 **יתרת חופשה**\n\nנכון להיום:\n- **ימי חופשה שנתיים:** 18 ימים\n- **שנוצלו:** 7 ימים\n- **נותרו:** 11 ימים ✅\n- **ימי מחלה נותרו:** 27 ימים\n\nלמידע מלא על שכר ותנאים, עבור למרכז השכר.`,
  approve_request: `📋 **בקשות ממתינות לאישורך:**\n\n1. נועה לוי – החלפת משמרת (20.05) 🔴 דחוף\n2. גל בן-דוד – יום חופשה (22.05)\n3. כרמלה שמש – עבודה מהבית (25.05)\n\nרוצה שאטפל באחת מהן?`,
};

function Avatar({ state }) {
  const isTalking = state === 'talking';
  const isListening = state === 'listening';
  const isThinking = state === 'thinking';

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-4">
      {/* Avatar Circle */}
      <div className="relative">
        <div className={`w-32 h-32 rounded-full flex items-center justify-center relative
          ${isTalking ? 'ring-4 ring-sky-400/50 ring-offset-4 ring-offset-slate-900' : ''}
          ${isListening ? 'ring-4 ring-emerald-400/50 ring-offset-4 ring-offset-slate-900' : ''}
          transition-all duration-300`}
          style={{ background: 'linear-gradient(135deg, #0EA5E9, #06B6D4)' }}>

          {/* Face */}
          <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center">
            {/* Eyes */}
            <div className="absolute top-8 flex gap-5">
              <div className={`w-3 h-3 rounded-full bg-white ${isThinking ? 'animate-pulse' : ''}`} />
              <div className={`w-3 h-3 rounded-full bg-white ${isThinking ? 'animate-pulse' : ''}`} />
            </div>
            {/* Mouth */}
            <div className="absolute bottom-7 flex items-center justify-center">
              {isTalking ? (
                <div className="w-10 h-4 bg-white rounded-full mouth-talking" />
              ) : isThinking ? (
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-white typing-dot"
                      style={{ '--delay': `${i * 0.2}s` }} />
                  ))}
                </div>
              ) : (
                <div className="w-8 h-1.5 bg-white rounded-full" />
              )}
            </div>
          </div>

          {/* Pulse ring when talking */}
          {isTalking && (
            <div className="absolute inset-0 rounded-full border-2 border-sky-300/30 animate-ping" />
          )}
        </div>

        {/* Sound waves */}
        {isTalking && (
          <div className="absolute -left-6 top-1/2 -translate-y-1/2 flex gap-0.5 items-center">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="w-1 bg-sky-400 rounded-full sound-bar"
                style={{ height: '12px', '--delay': `${i * 0.15}s` }} />
            ))}
          </div>
        )}
        {isTalking && (
          <div className="absolute -right-6 top-1/2 -translate-y-1/2 flex gap-0.5 items-center">
            {[3, 2, 1, 0].map((i) => (
              <div key={i} className="w-1 bg-sky-400 rounded-full sound-bar"
                style={{ height: '12px', '--delay': `${i * 0.15}s` }} />
            ))}
          </div>
        )}

        {/* Listening indicator */}
        {isListening && (
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
            <div className="w-6 h-6 rounded-full bg-emerald-400 flex items-center justify-center animate-pulse">
              <Mic size={12} className="text-white" />
            </div>
          </div>
        )}
      </div>

      <div className="text-center">
        <div className="text-white font-semibold">Maya</div>
        <div className="text-slate-400 text-xs">
          {isTalking ? 'מדברת...' : isListening ? 'מקשיבה...' : isThinking ? 'חושבת...' : 'העוזרת שלך'}
        </div>
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-3 max-w-xs">
      <div className="w-7 h-7 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
        M
      </div>
      <div className="glass rounded-2xl rounded-tr-sm px-4 py-3 flex gap-1.5 items-center">
        {[0, 1, 2].map((i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-sky-400 typing-dot"
            style={{ '--delay': `${i * 0.2}s` }} />
        ))}
      </div>
    </div>
  );
}

function ChatMessage({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex items-end gap-3 animate-[slideUp_0.2s_ease-out] ${isUser ? 'flex-row-reverse' : ''}`}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          M
        </div>
      )}
      <div className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-2xl text-sm leading-relaxed
        ${isUser
          ? 'gradient-primary text-white rounded-bl-sm'
          : 'glass text-slate-200 rounded-br-sm'
        }`}>
        {msg.content.split('\n').map((line, i) => {
          const parts = line.split(/\*\*(.*?)\*\*/g);
          return (
            <p key={i} className={i > 0 ? 'mt-1' : ''}>
              {parts.map((part, j) =>
                j % 2 === 1 ? <strong key={j} className="text-white">{part}</strong> : part
              )}
            </p>
          );
        })}
        <div className="text-xs opacity-50 mt-1 text-left">{msg.time}</div>
      </div>
    </div>
  );
}

export default function AIAssistant({ user, onNavigate }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: `שלום ${user.firstName}! 👋 אני Maya, העוזרת האישית שלך.\nאני יכולה לעזור עם משמרות, פרוטוקולים, מיילים, שאלות שכר ועוד.\nבמה אוכל לעזור היום?`,
      time: new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [avatarState, setAvatarState] = useState('idle');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const messageHistory = useRef([]);

  const actions = QUICK_ACTIONS[user.role] || QUICK_ACTIONS.doctor;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addMessage = (role, content) => {
    const msg = {
      id: Date.now(),
      role,
      content,
      time: new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, msg]);
    return msg;
  };

  const handleSend = useCallback(async (text) => {
    const userText = text || input.trim();
    if (!userText || isLoading) return;

    setInput('');
    addMessage('user', userText);
    messageHistory.current.push({ role: 'user', content: userText });

    setIsLoading(true);
    setAvatarState('thinking');

    await new Promise((r) => setTimeout(r, 600));
    setAvatarState('talking');

    const response = await callClaude(messageHistory.current, user.role);
    messageHistory.current.push({ role: 'assistant', content: response });

    addMessage('assistant', response);
    setIsLoading(false);

    await new Promise((r) => setTimeout(r, Math.min(response.length * 20, 3000)));
    setAvatarState('idle');
  }, [input, isLoading, user.role]);

  const handleAction = (action) => {
    const msg = ACTION_MESSAGES[action] || 'עזור לי';
    setInput('');
    addMessage('user', msg);

    const response = ACTION_RESPONSES[action];
    if (response) {
      setAvatarState('thinking');
      setTimeout(() => {
        setAvatarState('talking');
        addMessage('assistant', response);
        setTimeout(() => setAvatarState('idle'), 2000);
      }, 800);
    } else {
      handleSend(msg);
    }

    if (action === 'email') setTimeout(() => onNavigate('email'), 500);
    if (action === 'find_employee') setTimeout(() => onNavigate('directory'), 500);
    if (action === 'protocol') setTimeout(() => onNavigate('protocols'), 500);
    if (action === 'shift_swap') setTimeout(() => onNavigate('shifts'), 500);
    if (action === 'salary') setTimeout(() => onNavigate('payroll'), 500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-4 animate-[fadeIn_0.4s_ease-out]">

      {/* Quick Actions */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.action}
              onClick={() => handleAction(action.action)}
              className={`glass rounded-xl p-3 flex flex-col items-center gap-2 hover:bg-white/10 transition-all duration-200 active:scale-95`}
            >
              <div className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center`}>
                <Icon size={16} />
              </div>
              <span className="text-white text-xs font-medium text-center leading-tight">{action.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex gap-4 min-h-0">

        {/* Avatar Panel */}
        <div className="hidden lg:flex w-64 flex-shrink-0 glass rounded-2xl">
          <Avatar state={avatarState} />
        </div>

        {/* Chat Panel */}
        <div className="flex-1 glass rounded-2xl flex flex-col">

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} msg={msg} />
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <TypingIndicator />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3">
              <button
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-white transition-colors flex-shrink-0"
                title="דיבור (בקרוב)"
              >
                <Mic size={18} />
              </button>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="שאל אותי כל שאלה..."
                className="input-field flex-1 text-right"
                disabled={isLoading}
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white
                  disabled:opacity-50 hover:opacity-90 active:scale-95 transition-all flex-shrink-0"
              >
                {isLoading ? (
                  <Loader size={16} className="animate-spin" />
                ) : (
                  <Send size={16} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
