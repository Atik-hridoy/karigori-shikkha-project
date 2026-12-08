import React, { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Modal from './components/Modal.jsx'
import HomePage from './pages/HomePage.jsx'
import StudentRegister from './pages/StudentRegister.jsx'
import InstructorRegister from './pages/InstructorRegister.jsx'
import InstructorDashboard from './pages/InstructorDashboard.jsx'
import LiveClassRoom from './pages/LiveClassRoom.jsx'
import { DEMO_USER } from './data/mockData.js'

export default function App() {
  const [view, setView] = useState('home')
  const [demoOpen, setDemoOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [browse, setBrowse] = useState({ category: 'Sob', query: '', key: 0 })
  const [headerQuery, setHeaderQuery] = useState('')
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [view])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 3000)
    return () => clearTimeout(timer)
  }, [toast])
  const navigate = (next) => {
    if (next === 'home') {
      setBrowse(previous => ({ category: 'Sob', query: '', key: previous.key + 1, scroll: false }))
      setHeaderQuery('')
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    setView(next)
  }
  const browseCourses = (category = 'Sob', query = '') => {
    setBrowse(previous => ({ category, query, key: previous.key + 1, scroll: true }))
    setView('home')
  }

  const goDemo = () => { setDemoOpen(false); setView('dashboard'); setToast('ডেমো ড্যাশবোর্ডে স্বাগতম।') }
  const goLive = () => setView('live')

  return (
    <div className="app">
      {view !== 'dashboard' && view !== 'live' && <Header onNavigate={navigate} onDemoLogin={() => setDemoOpen(true)} onDashboard={() => setView('dashboard')} onBrowse={browseCourses} query={headerQuery} setQuery={setHeaderQuery} />}
      {toast && <div role="status" className="toast fixed">{toast}</div>}
      {view === 'home' && <HomePage onNavigate={navigate} onLive={goLive} onEnroll={() => setView('student-register')} browse={browse} onQueryChange={setHeaderQuery} />}
      {view === 'student-register' && <StudentRegister onNavigate={setView} onDemo={goDemo} />}
      {view === 'instructor-register' && <InstructorRegister onNavigate={setView} onDemo={goDemo} />}
      {view === 'dashboard' && <InstructorDashboard onHome={() => setView('home')} onLive={goLive} />}
      {view === 'live' && <LiveClassRoom onEnd={() => { setView('dashboard'); setToast('Class shesh hoye geche') }} />}
      {view !== 'dashboard' && view !== 'live' && (
        <Footer onNavigate={navigate} onBrowse={browseCourses} onDemoLogin={() => setDemoOpen(true)} />
      )}
      <Modal open={demoOpen} onClose={() => setDemoOpen(false)} title="Demo Login" subtitle="Kichu fill kora lagbe na">
        <p>Email: <b>{DEMO_USER.email}</b><br />Demo Pass: <b>{DEMO_USER.pass}</b></p>
        <button className="tw:btn tw:w-full tw:btn-lg" onClick={goDemo}>Demo diye Instructor Dashboard e Jao</button>
        <button className="tw:btn tw:btn-outline tw:w-full" onClick={() => { setDemoOpen(false); setView('home'); setToast('Demo Student hishebe login hoye geche') }}>Demo diye Student Hishebe Dekho</button>
        <p className="muted small center">Real account er jonno Registration koro, demo sudhu dekhar jonno.</p>
      </Modal>
    </div>
  )
}
