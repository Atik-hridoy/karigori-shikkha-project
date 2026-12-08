import React, { useState } from 'react'
import Modal from '../components/Modal.jsx'
import Icon from '../components/Icon.jsx'
import BrandLogo from '../components/BrandLogo.jsx'
import { STUDENTS, LIVE_CLASSES } from '../data/mockData.js'

const TABS = ['Overview', 'Course Library', 'Student Manage', 'Online Class', 'Earnings', 'Settings']
const TAB_ICONS = { Overview: 'chart', 'Course Library': 'book', 'Student Manage': 'users', 'Online Class': 'play', Earnings: 'chart', Settings: 'wrench' }

export default function InstructorDashboard({ onHome, onLive }) {
  const [tab, setTab] = useState('Overview')
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState('')
  const [classes, setClasses] = useState(LIVE_CLASSES)
  const [courses, setCourses] = useState([
    { name: 'Basic Electrical Wiring', students: 2340, rating: 4.9, price: 1999, status: 'Published' },
    { name: 'Advanced Motor Repair', students: 1120, rating: 4.8, price: 2499, status: 'Published' },
    { name: 'Solar Panel Installation', students: 980, rating: 4.9, price: 2999, status: 'Draft' },
    { name: 'House Wiring Safety', students: 760, rating: 4.7, price: 1299, status: 'Review e' },
  ])
  const closeModal = (msg) => { setModal(null); if (msg) { setToast(msg); setTimeout(() => setToast(''), 3000) } }

  return (
    <div className="dashboard">
      <aside className="sidebar" data-theme="karigori-dark">
        <div className="tw:flex tw:w-full tw:items-center tw:gap-3 tw:lg:flex-col tw:lg:items-start"><button data-theme="karigori" className="tw:block tw:w-44 tw:max-w-full tw:shrink-0 tw:rounded-xl tw:bg-base-100 tw:p-2 tw:lg:w-full" onClick={onHome} aria-label="Karigori Shikkha home"><BrandLogo className="tw:w-full"/></button><span className="tw:badge tw:badge-ghost tw:badge-sm">Demo Mode</span></div>
        <div className="sidebar-profile"><div className="avatar-lg">RU</div><div><b>Rahim Uddin</b><p className="muted small">Electrical Expert</p></div></div>
        <nav aria-label="Instructor navigation"><ul className="tw:menu tw:grid tw:w-full tw:grid-cols-2 tw:gap-1 tw:p-0 tw:lg:flex">{TABS.map(t => <li key={t}><button className={tab === t ? 'tw:menu-active tw:text-sm' : 'tw:text-sm'} aria-current={tab === t ? 'page' : undefined} onClick={() => setTab(t)}><Icon name={TAB_ICONS[t]} size={19}/><span>{t}</span></button></li>)}</ul></nav>
        <button className="tw:btn tw:btn-outline tw:w-full" onClick={onHome}>← Home e Jao</button>
        <button className="tw:btn tw:w-full" onClick={onLive}>🔴 Live Class e Jao</button>
      </aside>
      <main className="dash-main">
        <div className="dash-top"><h2>{tab}</h2><span className="tw:badge tw:badge-ghost">Demo • karigori123</span></div>
        {toast && <div className="toast">✅ {toast}</div>}

        {tab === 'Overview' && (
          <div>
            <div className="workspace-welcome"><div><span className="eyebrow">YOUR TEACHING SPACE</span><h1>ফিরে এসে ভালো লাগছে, Rahim.</h1><p>তোমার অভিজ্ঞতা দিয়ে আজও কারও নতুন শেখা শুরু হোক।</p><button className="tw:btn" onClick={onLive}><Icon name="play" size={17}/>Open live classroom</button></div><div className="workspace-next"><Icon name="book" size={32}/><small>NEXT ON YOUR SCHEDULE</small><strong>{classes[0]?.title || 'Your next class'}</strong><span>{classes[0]?.date || 'No class scheduled'}</span></div></div>
            <div className="tw:stats tw:mb-6 tw:grid tw:w-full tw:grid-flow-row tw:grid-cols-2 tw:overflow-visible tw:border tw:border-base-300 tw:bg-base-100 tw:shadow-sm tw:xl:grid-cols-4">
              <div className="tw:stat tw:min-w-0 tw:p-5"><div className="tw:stat-title tw:text-xs">Total students</div><div className="tw:stat-value tw:text-2xl">1,240</div><div className="tw:stat-desc tw:mt-1">Across your courses</div></div>
              <div className="tw:stat tw:min-w-0 tw:p-5"><div className="tw:stat-title tw:text-xs">Total courses</div><div className="tw:stat-value tw:text-2xl">{courses.length}</div><div className="tw:stat-desc tw:mt-1">In your course library</div></div>
              <div className="tw:stat tw:min-w-0 tw:p-5"><div className="tw:stat-title tw:text-xs">Total earnings</div><div className="tw:stat-value tw:text-2xl">৳1,85,000</div><div className="tw:stat-desc tw:mt-1">Demo earnings overview</div></div>
              <div className="tw:stat tw:min-w-0 tw:p-5"><div className="tw:stat-title tw:text-xs">Average rating</div><div className="tw:stat-value tw:flex tw:items-center tw:gap-2 tw:text-2xl">4.9 <Icon name="star" size={20}/></div><div className="tw:stat-desc tw:mt-1">Learner feedback</div></div>
            </div>
            <div className="grid-2">
              <div className="tw:card tw:card-border tw:gap-3 tw:bg-base-100 tw:p-6"><h3 className="tw:text-lg tw:font-semibold">Upcoming Live Class</h3><p><b>Kal 8 PM - Wiring Safety Live</b> • 24 jon join korbe</p><button className="tw:btn" onClick={onLive}>Class Start Koro</button></div>
              <div className="tw:card tw:card-border tw:gap-3 tw:bg-base-100 tw:p-6"><h3 className="tw:text-lg tw:font-semibold">Recent Activity</h3><p>• Rahim enrolled in Electrical Wiring</p><p>• New review 5 star — Mim Akter</p><p>• Payment ৳1,999 received</p></div>
            </div>
          </div>
        )}

        {tab === 'Course Library' && (
          <div>
            <div className="toolbar"><input className="tw:input tw:w-full" placeholder="Course search..." /><button className="tw:btn" onClick={() => setModal('course')}>+ Notun Course Banao</button></div>
            <div className="table-card">{courses.map((c, i) => (
              <div key={i} className="table-row"><div><b>{c.name}</b><p className="muted small">{c.students} student • ⭐ {c.rating}</p></div><span className="tw:badge tw:badge-ghost">{c.status}</span><b>৳{c.price}</b><div><button className="tw:btn tw:btn-outline tw:btn-sm">Edit</button> <button className="tw:btn tw:btn-ghost tw:btn-sm">Delete</button></div></div>
            ))}</div>
            <p className="muted small">Create and manage courses in one place.</p>
          </div>
        )}

        {tab === 'Student Manage' && (
          <div>
            <div className="toolbar"><input className="tw:input tw:w-full" placeholder="Student search..." /><select className="tw:select tw:w-full"><option>Sob Course</option><option>Electrical</option><option>Tailoring</option></select></div>
            <div className="stat-grid small"><div className="stat"><span>Active</span><b>850</b></div><div className="stat"><span>Completed</span><b>320</b></div></div>
            <div className="table-card">{STUDENTS.map(s => (
              <div key={s.id} className="table-row"><div className="flex"><span className="avatar-sm">{s.initials}</span><div><b>{s.name}</b><p className="muted small">{s.course}</p></div></div><div className="progress sm"><div style={{ width: `${s.progress}%` }} /></div><span>{s.progress}%</span><span className="tw:badge tw:badge-ghost">{s.status}</span><button className="tw:btn tw:btn-outline tw:btn-sm" onClick={() => setModal('message')}>Message</button></div>
            ))}</div>
          </div>
        )}

        {tab === 'Online Class' && (
          <div>
            <button className="tw:btn" onClick={() => setModal('class')}>+ Notun Live Class Schedule Koro</button>
            <h3 className="tw:text-lg tw:font-semibold" style={{ marginTop: 20 }}>Upcoming Live Classes</h3>
            <div className="table-card">{classes.map(c => (
              <div key={c.id} className="table-row"><div><b>{c.title}</b><p className="muted small">{c.course} • {c.date} • {c.students} jon</p></div><span className="tw:badge tw:badge-ghost">{c.status}</span><div><button className="tw:btn tw:btn-sm" onClick={onLive}>Join / Start</button> <button className="tw:btn tw:btn-outline tw:btn-sm" onClick={() => setModal('class')}>Edit</button></div></div>
            ))}</div>
          </div>
        )}

        {tab === 'Earnings' && (
          <div><div className="stat-grid"><div className="stat"><span>This Month</span><b>৳42,000</b></div><div className="stat"><span>Total Withdraw</span><b>৳1,20,000</b></div><div className="stat"><span>Pending</span><b>৳18,000</b></div></div><button className="tw:btn" onClick={() => setModal('withdraw')}>Withdraw Koro</button><div className="tw:card tw:card-border tw:gap-3 tw:bg-base-100 tw:p-6" style={{ marginTop: 16 }}><h3 className="tw:text-lg tw:font-semibold">Recent Transactions</h3><p>• ৳1,999 — Basic Electrical Wiring — Kal</p><p>• ৳2,499 — Mobile Servicing — Goto Kal</p></div></div>
        )}

        {tab === 'Settings' && (
          <div className="tw:card tw:card-border tw:gap-3 tw:bg-base-100 tw:p-6"><h3 className="tw:text-lg tw:font-semibold">Instructor Profile</h3><p><b>Rahim Uddin</b> • Electrical Expert • bKash: 01XXXXXXXXX</p><button className="tw:btn" onClick={() => setModal('settings')}>Edit Profile</button><p className="muted small">Keep your teaching profile up to date.</p></div>
        )}
      </main>

      <Modal open={modal === 'course'} onClose={() => setModal(null)} title="Notun Course Banao" subtitle="কোর্সের বিষয়, মূল্য ও তথ্য যোগ করো।">
        <form className="tw:space-y-5" onSubmit={e => { e.preventDefault(); const fd = new FormData(e.target); setCourses(prev => [{ name: fd.get('title') || 'Notun Course', students: 0, rating: 0, price: Number(fd.get('price') || 0), status: 'Draft' }, ...prev]); closeModal('Course toiri hoye geche!') }}>
          <label>Course Title<input className="tw:input tw:w-full" name="title" required placeholder="e.g. Basic Wiring" /></label>
          <div className="grid-2"><label>Category<select className="tw:select tw:w-full"><option>Electrical</option><option>Tailoring</option><option>Plumbing</option></select></label><label>Price (৳)<input className="tw:input tw:w-full" name="price" type="number" placeholder="1999" /></label></div>
          <label>Description<textarea className="tw:textarea tw:min-h-24 tw:w-full" rows={3} placeholder="Course somporke likhun..." /></label>
          <div className="grid-2"><button className="tw:btn" type="submit">Save Course</button><button className="tw:btn tw:btn-outline" type="button" onClick={() => setModal(null)}>Cancel</button></div>
        </form>
      </Modal>

      <Modal open={modal === 'class'} onClose={() => setModal(null)} title="Notun Live Class Schedule" subtitle="শিক্ষার্থীদের জন্য নতুন ক্লাসের সময় নির্ধারণ করো।">
        <form className="tw:space-y-5" onSubmit={e => { e.preventDefault(); const fd = new FormData(e.target); setClasses(prev => [{ id: Date.now(), title: fd.get('title') || 'Notun Class', course: fd.get('course') || 'General', date: fd.get('date') || 'Kal', students: 0, status: 'Upcoming' }, ...prev]); closeModal('Live class schedule hoye geche!') }}>
          <label>Class Title<input className="tw:input tw:w-full" name="title" required placeholder="e.g. Wiring Safety Live" /></label>
          <div className="grid-2"><label>Course<select className="tw:select tw:w-full" name="course"><option>Basic Electrical Wiring</option><option>Mobile Servicing</option></select></label><label>Date<input className="tw:input tw:w-full" name="date" type="date" /></label></div>
          <div className="grid-2"><label>Time<input className="tw:input tw:w-full" type="time" /></label><label>Duration<input className="tw:input tw:w-full" placeholder="60 min" /></label></div>
          <div className="grid-2"><button className="tw:btn" type="submit">Schedule Koro</button><button className="tw:btn tw:btn-outline" type="button" onClick={() => setModal(null)}>Cancel</button></div>
        </form>
      </Modal>

      <Modal open={modal === 'withdraw'} onClose={() => setModal(null)} title="Withdraw Koro"><form className="tw:space-y-5" onSubmit={e => { e.preventDefault(); closeModal('Withdraw request joma hoye geche!') }}><label>Amount (৳)<input className="tw:input tw:w-full" required placeholder="5000" /></label><label>Method<select className="tw:select tw:w-full"><option>bKash</option><option>Nagad</option><option>Rocket</option></select></label><button className="tw:btn tw:w-full" type="submit">Withdraw</button></form></Modal>
      <Modal open={modal === 'settings'} onClose={() => setModal(null)} title="Profile Edit"><form className="tw:space-y-5" onSubmit={e => { e.preventDefault(); closeModal('Profile update hoye geche!') }}><label>Name<input className="tw:input tw:w-full" defaultValue="Rahim Uddin" /></label><label>Bio<textarea className="tw:textarea tw:min-h-24 tw:w-full" rows={2} defaultValue="Electrical Expert - 8 bochor oviggota" /></label><button className="tw:btn tw:w-full" type="submit">Save</button></form></Modal>
      <Modal open={modal === 'message'} onClose={() => setModal(null)} title="Student ke Message"><label>Message<textarea className="tw:textarea tw:min-h-24 tw:w-full" rows={3} placeholder="Message likhun..." /></label><button className="tw:btn tw:w-full" onClick={() => closeModal('Message pathano hoye geche!')}>Send</button></Modal>
    </div>
  )
}
