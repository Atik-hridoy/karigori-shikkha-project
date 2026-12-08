# Karigori Shikkha — Vite + React (Pro Maintainable Codebase)

Instructor - Student Learning Platform. Fiverr clone concept, but Instructor teaches, Student learns.

## Tech
- Node.js + Vite + React 18
- No UI library — custom CSS design system (ivory / black / gold)
- No backend needed for demo — mock data in `src/data/mockData.js`

## Run
```bash
npm install
npm run dev
# open http://localhost:5173
```

Build:
```bash
npm run build
npm run preview
```

## Demo Login
Email: demo@karigori.com
Pass: karigori123
- Header > Demo Login > Demo diye Dashboard e Jao
- Kichu fill kora lagbe na

## Folder Structure (Maintainable)
```
src/
  main.jsx          — entry
  App.jsx           — view routing (home / register / dashboard / live)
  index.css         — design tokens + responsive system
  data/mockData.js  — courses, instructors, students, live classes
  components/
    Header.jsx      — top nav
    Modal.jsx       — reusable modal (on-demand forms)
    CourseCard.jsx  — course card
  pages/
    HomePage.jsx            — home, no forms
    StudentRegister.jsx     — student form page
    InstructorRegister.jsx  — instructor form page
    InstructorDashboard.jsx — sidebar + tabs + modals
    LiveClassRoom.jsx       — Zoom/Meet-like room
```

## Rules Followed
- Home e kono form nai
- Sob form Modal e — jokhon dorkar tokhon khulbe
- Toggle nai — Student / Instructor er alada alada form + page
- Instructor Dashboard: Course Library, Student Manage, Online Class, Earnings
- Live Class: built-in video grid, chat, participants, screen share, record
- Responsive: mobile 1 col, tablet 2 col, desktop 3-4 col, 8px spacing system
