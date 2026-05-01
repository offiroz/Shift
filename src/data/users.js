export const USERS = [
  {
    id: 'doctor',
    name: 'ד"ר מירב כהן',
    firstName: 'מירב',
    role: 'doctor',
    roleLabel: 'רופאה בכירה',
    department: 'פנימית א\'',
    password: 'dr123',
    color: '#0EA5E9',
    colorClass: 'blue',
    initials: 'מכ',
    email: 'mirav.cohen@hospital.co.il',
    phone: '03-5555-101',
    manager: 'פרופ\' אורי לוי',
  },
  {
    id: 'nurse',
    name: 'נועה לוי',
    firstName: 'נועה',
    role: 'nurse',
    roleLabel: 'אחות אחראית',
    department: 'חדר מיון',
    password: 'nurse123',
    color: '#10B981',
    colorClass: 'green',
    initials: 'נל',
    email: 'noa.levi@hospital.co.il',
    phone: '03-5555-202',
    manager: 'ד"ר דני אברהם',
  },
  {
    id: 'manager',
    name: 'רמי שטרן',
    firstName: 'רמי',
    role: 'manager',
    roleLabel: 'מנהל מחלקה',
    department: 'פנימית א\'',
    password: 'manager123',
    color: '#8B5CF6',
    colorClass: 'purple',
    initials: 'רש',
    email: 'rami.stern@hospital.co.il',
    phone: '03-5555-303',
    manager: 'מנכ"ל בית החולים',
  },
  {
    id: 'hr',
    name: 'שירה דוד',
    firstName: 'שירה',
    role: 'hr',
    roleLabel: 'רכזת HR',
    department: 'משאבי אנוש',
    password: 'hr123',
    color: '#F59E0B',
    colorClass: 'orange',
    initials: 'שד',
    email: 'shira.david@hospital.co.il',
    phone: '03-5555-404',
    manager: 'מנהל משאבי אנוש',
  },
];

export const ROLE_ICONS = {
  doctor: '🩺',
  nurse: '👩‍⚕️',
  manager: '👔',
  hr: '👥',
};

export const getUserById = (id) => USERS.find((u) => u.id === id);

export const authenticate = (username, password) => {
  return USERS.find(
    (u) =>
      (u.name === username || u.firstName === username || u.id === username) &&
      u.password === password
  );
};
