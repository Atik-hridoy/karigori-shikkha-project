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
import { LanguageProvider, useLanguage } from './context/LanguageContext.jsx'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'

function AppContent() {
  const { t } = useLanguage()
  const { user, profile, signIn, logout, isConfigured } = useAuth()
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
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

  const goDemo = () => { setDemoOpen(false); setView('dashboard'); setToast(t('ডেমো ড্যাশবোর্ডে স্বাগতম।', 'Welcome to the Demo Dashboard.')) }
  const goLive = () => setView('live')

  const handleFirebaseLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    setLoginLoading(true)
    try {
      await signIn(loginEmail, loginPass)
      setDemoOpen(false)
      setLoginEmail('')
      setLoginPass('')
      setToast(t('সফলভাবে লগইন হয়েছে।', 'Signed in successfully.'))
    } catch (err) {
      setLoginError(err.message || t('লগইন করা যায়নি।', 'Failed to sign in.'))
    } finally {
      setLoginLoading(false)
    }
  }

  return (
    <div className="app">
      {view !== 'dashboard' && view !== 'live' && <Header onNavigate={navigate} onDemoLogin={() => setDemoOpen(true)} onDashboard={() => setView('dashboard')} onBrowse={browseCourses} query={headerQuery} setQuery={setHeaderQuery} user={user} profile={profile} onLogout={async () => { await logout(); setToast(t('সাইন আউট হয়েছে।', 'Signed out.')) }} />}
      {toast && <div role="status" className="toast fixed">{toast}</div>}
      {view === 'home' && <HomePage onNavigate={navigate} onLive={goLive} onEnroll={() => setView('student-register')} browse={browse} onQueryChange={setHeaderQuery} />}
      {view === 'student-register' && <StudentRegister onNavigate={setView} onDemo={goDemo} />}
      {view === 'instructor-register' && <InstructorRegister onNavigate={setView} onDemo={goDemo} />}
      {view === 'dashboard' && <InstructorDashboard onHome={() => setView('home')} onLive={goLive} />}
      {view === 'live' && <LiveClassRoom onEnd={() => { setView('dashboard'); setToast(t('ক্লাস শেষ হয়েছে।', 'Class has ended.')) }} />}
      {view !== 'dashboard' && view !== 'live' && (
        <Footer onNavigate={navigate} onBrowse={browseCourses} onDemoLogin={() => setDemoOpen(true)} />
      )}
      <Modal open={demoOpen} onClose={() => { setDemoOpen(false); setLoginError('') }} title={t('সাইন ইন', 'Sign In')} subtitle={isConfigured ? t('আপনার অ্যাকাউন্ট দিয়ে লগইন করুন', 'Sign in with your account') : t('ডেমো লগইন (Firebase কনফিগার করা হয়নি)', 'Demo Login (Firebase not configured yet)')}>
        <form className="tw:space-y-3" onSubmit={handleFirebaseLogin}>
          <input className="tw:input tw:w-full" type="email" required placeholder={t('ইমেইল ঠিকানা', 'Email address')} value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
          <input className="tw:input tw:w-full" type="password" required placeholder={t('পাসওয়ার্ড', 'Password')} value={loginPass} onChange={(e) => setLoginPass(e.target.value)} />
          {loginError && <p className="tw:text-sm tw:text-error">{loginError}</p>}
          <button className="tw:btn tw:btn-primary tw:w-full" type="submit" disabled={loginLoading}>
            {loginLoading ? t('অপেক্ষা করুন...', 'Signing in...') : t('সাইন ইন করুন', 'Sign In')}
          </button>
        </form>
        <div className="tw:divider tw:my-2 tw:text-xs">{t('অথবা ডেমো দেখুন', 'OR TRY DEMO')}</div>
        <p className="tw:text-xs tw:text-base-content/70">{t('ইমেইল:', 'Email:')} <b>{DEMO_USER.email}</b> · {t('পাসওয়ার্ড:', 'Pass:')} <b>{DEMO_USER.pass}</b></p>
        <button className="tw:btn tw:btn-outline tw:w-full tw:btn-sm" onClick={goDemo}>{t('ডেমো দিয়ে ইনস্ট্রাক্টর ড্যাশবোর্ডে যান', 'Go to Instructor Dashboard (Demo)')}</button>
        <button className="tw:btn tw:btn-ghost tw:w-full tw:btn-sm" onClick={() => { setDemoOpen(false); setView('home'); setToast(t('ডেমো স্টুডেন্ট হিসেবে লগইন হয়েছে।', 'Logged in as Demo Student.')) }}>{t('ডেমো দিয়ে স্টুডেন্ট হিসেবে দেখুন', 'View as Demo Student')}</button>
      </Modal>
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LanguageProvider>
  )
}
