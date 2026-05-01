const CLAUDE_API_KEY = import.meta.env.VITE_CLAUDE_API_KEY || '';

const SYSTEM_PROMPTS = {
  doctor: `אתה Maya, עוזרת AI של בית החולים לד"ר מירב כהן, רופאה בכירה במחלקת פנימית א'.
אתה עוזרת בשאלות קליניות, ניהול משמרות, ניסוח מסמכים וכל נושא ארגוני.
ענה בעברית, בגובה העיניים, תמציתי ומקצועי. אל תמציא מידע רפואי שאינך בטוח בו.`,

  nurse: `אתה Maya, עוזרת AI של בית החולים לנועה לוי, אחות אחראית בחדר מיון.
אתה עוזרת בפרוטוקולים, ניהול משמרות, תיאום עם הצוות וכל נושא ארגוני.
ענה בעברית, תמציתי ומעשי. תמיד תעדוף בטיחות המטופל.`,

  manager: `אתה Maya, עוזרת AI של בית החולים לרמי שטרן, מנהל מחלקת פנימית א'.
אתה עוזר בניהול צוות, אישור בקשות, ניתוח נתונים וניהול שוטף.
ענה בעברית, תמציתי ומנהלי. הצע פתרונות מעשיים.`,

  hr: `אתה Maya, עוזרת AI של בית החולים לשירה דוד, רכזת משאבי אנוש.
אתה עוזרת בשאלות שכר, חופשות, נסיעות, קליטת עובדים וכל נושא HR.
ענה בעברית על פי מדיניות הארגון. תמיד הפנה לגורם הרלוונטי במקרה של ספק.`,
};

export async function callClaude(messages, role) {
  if (!CLAUDE_API_KEY) {
    return simulateResponse(messages[messages.length - 1]?.content || '');
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': CLAUDE_API_KEY,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: SYSTEM_PROMPTS[role] || SYSTEM_PROMPTS.doctor,
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    return data.content[0]?.text || 'לא הצלחתי להבין. נסה שוב.';
  } catch (error) {
    console.error('Claude API error:', error);
    return simulateResponse(messages[messages.length - 1]?.content || '');
  }
}

function simulateResponse(userMessage) {
  const msg = userMessage.toLowerCase();

  if (msg.includes('שלום') || msg.includes('היי') || msg.includes('בוקר')) {
    return 'שלום! אני Maya, העוזרת הארגונית שלך. אני כאן לעזור בכל שאלה – פרוטוקולים, משמרות, מיילים ועוד. במה אוכל לעזור היום?';
  }
  if (msg.includes('פרוטוקול') || msg.includes('protocol')) {
    return 'אני יכולה לעזור עם פרוטוקולים רפואיים. עבור לאפליקציית הפרוטוקולים לצפייה בכל הפרוטוקולים, או ספר לי באיזה מצב קליני מדובר ואמצא לך את המתאים.';
  }
  if (msg.includes('משמרת') || msg.includes('חופש') || msg.includes('החלפה')) {
    return 'לניהול משמרות ובקשות החלפה, עבור למסך המשמרות. שם תוכל לראות את לוח המשמרות שלך, לבקש החלפה ולבדוק את הצוות במשמרת.';
  }
  if (msg.includes('מייל') || msg.includes('mail')) {
    return 'אני יכולה לנסח מייל מקצועי עבורך! לחץ על "נסח מייל" בקיצורי הדרך, או ספר לי מה תרצה לכתוב ולמי.';
  }
  if (msg.includes('שכר') || msg.includes('משכורת') || msg.includes('חופשה')) {
    return 'לשאלות שכר וחופשה, עבור למרכז השכר. שם תמצא את תלושי השכר שלך, יתרת ימי החופשה ומידע על נסיעות.';
  }
  return 'תודה על השאלה! כרגע אני פועלת במצב דמו ללא חיבור ל-Claude API. הגדר את ה-VITE_CLAUDE_API_KEY כדי לקבל תשובות אמיתיות. בינתיים, אנסה לעזור: ' + userMessage.slice(0, 50) + '...';
}

export async function generateEmail(purpose, recipient, subject, details, senderRole) {
  if (!CLAUDE_API_KEY) {
    return generateEmailDemo(purpose, recipient, subject, details);
  }

  const prompt = `נסח מייל מקצועי בעברית עבור עובד בבית חולים.

פרטים:
- מטרה: ${purpose}
- נמען: ${recipient}
- נושא: ${subject}
- פרטים: ${details}
- תפקיד השולח: ${senderRole}

כתוב רק את גוף המייל (ללא "נושא:" בתחילה). כלול פתיחה, גוף, וחתימה מקצועית.`;

  try {
    const result = await callClaude(
      [{ role: 'user', content: prompt }],
      'doctor'
    );
    return result;
  } catch {
    return generateEmailDemo(purpose, recipient, subject, details);
  }
}

function generateEmailDemo(purpose, recipient, subject, details) {
  return `שלום ${recipient},

${details ? details : 'אני פונה אליך בנושא האמור.'}

${purpose === 'בקשה' ? 'אבקשך לטפל בבקשה זו בהקדם האפשרי.' : ''}
${purpose === 'דיווח' ? 'מצ"ב פרטים מלאים לעיונך.' : ''}
${purpose === 'שאלה' ? 'אשמח לקבל תשובתך בנושא.' : ''}

אהיה שמח/ה לספק כל מידע נוסף הנדרש.

בברכה,
[שמך]
בית החולים`;
}
