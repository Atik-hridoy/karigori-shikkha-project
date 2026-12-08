export const DEMO_USER = {
  email: 'demo@karigori.com',
  pass: 'karigori123',
  name: 'Rahim Uddin',
  role: 'instructor',
  expertise: 'Electrical Expert'
}

export const CATEGORIES = [
  'Sob', 'Electrical', 'Tailoring', 'Plumbing', 'Mobile Repair', 'Web Development', 'Graphics', 'Digital Marketing'
]

export const COURSES = [
  { id: 1, title: 'Basic Electrical Wiring - 0 theke Pro', instructor: 'Rahim Uddin', category: 'Electrical', rating: 4.9, reviews: 1240, students: 2340, duration: '12h 30m', lessons: 45, level: 'Beginner', price: 1999, oldPrice: 3999, type: 'Live', color: '#C9E9E2', icon: '⚡' },
  { id: 2, title: 'Professional Tailoring & Cutting Masterclass', instructor: 'Nasrin Akter', category: 'Tailoring', rating: 4.8, reviews: 890, students: 1890, duration: '10h 15m', lessons: 38, level: 'Beginner', price: 1499, oldPrice: 2999, type: 'Recorded', color: '#DCE5F0', icon: '✂️' },
  { id: 3, title: 'Mobile Servicing - Hardware + Software', instructor: 'Sakib Hasan', category: 'Mobile Repair', rating: 4.9, reviews: 2100, students: 3420, duration: '15h 00m', lessons: 62, level: 'Intermediate', price: 2499, oldPrice: 4999, type: 'Live', color: '#DFEDE6', icon: '📱' },
  { id: 4, title: 'Web Development with Flutter', instructor: 'Atik Ahmed', category: 'Web Development', rating: 5.0, reviews: 1560, students: 2870, duration: '22h 40m', lessons: 88, level: 'Advanced', price: 4999, oldPrice: 8999, type: 'Live', color: '#D8E8F2', icon: '💻' },
  { id: 5, title: 'Plumbing Master - Basar Kaj theke Industrial', instructor: 'Karim Sheikh', category: 'Plumbing', rating: 4.7, reviews: 640, students: 1120, duration: '8h 20m', lessons: 30, level: 'Beginner', price: 1299, oldPrice: 2499, type: 'Recorded', color: '#D5E9EA', icon: '🔧' },
  { id: 6, title: 'Graphics Design - Logo to Branding', instructor: 'Mim Akter', category: 'Graphics', rating: 4.8, reviews: 980, students: 1980, duration: '14h 10m', lessons: 52, level: 'Intermediate', price: 1999, oldPrice: 3499, type: 'Recorded', color: '#E0E6EF', icon: '🎨' },
  { id: 7, title: 'Solar Panel Installation Pro', instructor: 'Rahim Uddin', category: 'Electrical', rating: 4.9, reviews: 720, students: 980, duration: '9h 45m', lessons: 34, level: 'Advanced', price: 2999, oldPrice: 5999, type: 'Live', color: '#DDEBDD', icon: '☀️' },
  { id: 8, title: 'Digital Marketing - Facebook to Sales', instructor: 'Fahim Chowdhury', category: 'Digital Marketing', rating: 4.6, reviews: 1100, students: 2210, duration: '11h 30m', lessons: 44, level: 'Beginner', price: 1799, oldPrice: 3299, type: 'Live', color: '#D6E9E5', icon: '📈' }
]

export const INSTRUCTORS = [
  { id: 1, name: 'Rahim Uddin', expertise: 'Electrical Expert', rating: 4.9, students: 5420, courses: 8, initials: 'RU', color: '#0B756D' },
  { id: 2, name: 'Nasrin Akter', expertise: 'Tailoring Expert', rating: 4.8, students: 3890, courses: 6, initials: 'NA', color: '#345776' },
  { id: 3, name: 'Sakib Hasan', expertise: 'Mobile Repair Expert', rating: 4.9, students: 6120, courses: 7, initials: 'SH', color: '#33725D' },
  { id: 4, name: 'Atik Ahmed', expertise: 'Web & App Expert', rating: 5.0, students: 4890, courses: 9, initials: 'AA', color: '#294C69' }
]

export const STUDENTS = [
  { id: 1, name: 'Atik Rahman', course: 'Basic Electrical Wiring', progress: 78, lastActive: '2 ghonta age', status: 'Active', initials: 'AR' },
  { id: 2, name: 'Mim Akter', course: 'Tailoring Masterclass', progress: 92, lastActive: '1 din age', status: 'Active', initials: 'MA' },
  { id: 3, name: 'Sakib Khan', course: 'Mobile Servicing', progress: 45, lastActive: '3 ghonta age', status: 'Active', initials: 'SK' },
  { id: 4, name: 'Nusrat Jahan', course: 'Web Development', progress: 100, lastActive: '2 din age', status: 'Completed', initials: 'NJ' },
  { id: 5, name: 'Fahim Ahmed', course: 'Plumbing Master', progress: 32, lastActive: '5 ghonta age', status: 'Paused', initials: 'FA' },
  { id: 6, name: 'Priya Das', course: 'Graphics Design', progress: 68, lastActive: '1 ghonta age', status: 'Active', initials: 'PD' }
]

export const LIVE_CLASSES = [
  { id: 1, title: 'Wiring Safety Live', course: 'Basic Electrical Wiring', date: 'Kal, 8:00 PM', students: 24, status: 'Upcoming' },
  { id: 2, title: 'Motor Repair Q&A', course: 'Advanced Motor Repair', date: 'Por-shu, 7:00 PM', students: 18, status: 'Upcoming' },
  { id: 3, title: 'Solar Installation Demo', course: 'Solar Panel Installation', date: 'Goto Kal', students: 31, status: 'Done' }
]
