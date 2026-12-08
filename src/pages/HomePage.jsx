import React, { useEffect, useState } from 'react'
import CourseCard, { coursePhotos } from '../components/CourseCard.jsx'
import Icon from '../components/Icon.jsx'
import BrandLogo from '../components/BrandLogo.jsx'
import Modal from '../components/Modal.jsx'
import { COURSES, CATEGORIES, INSTRUCTORS } from '../data/mockData.js'

const skills = [
 {name:'Electrical',icon:'bolt',label:'Electrical'},
 {name:'Tailoring',icon:'scissors',label:'Tailoring'},
 {name:'Mobile Repair',icon:'phone',label:'Mobile Repair'},
 {name:'Web Development',icon:'code',label:'Web & App'},
 {name:'Plumbing',icon:'wrench',label:'Plumbing'},
 {name:'Graphics',icon:'palette',label:'Graphics & Design'},
 {name:'Digital Marketing',icon:'chart',label:'Digital Marketing'},
]
export default function HomePage({ onNavigate, onLive, onEnroll, browse, onQueryChange }) {
 const [search,setSearch] = useState('')
 const [cat,setCat] = useState('Sob')
 const [sort,setSort] = useState('recommended')
 const [format,setFormat] = useState('All')
 const [selectedCourse,setSelectedCourse] = useState(null)
 const [selectedInstructor,setSelectedInstructor] = useState(null)
 useEffect(()=>onQueryChange(search),[search,onQueryChange])
 useEffect(()=>{
  if(!browse?.key) return
  setSearch(browse.query || ''); setCat(browse.category || 'Sob'); setFormat('All')
  if (!browse.scroll) return
  const frame=requestAnimationFrame(()=>document.getElementById('courses')?.scrollIntoView({behavior:'smooth'}))
  return ()=>cancelAnimationFrame(frame)
 },[browse])
 const goCourses=()=>document.getElementById('courses')?.scrollIntoView({behavior:'smooth'})
 const chooseCategory=(name)=>{setCat(name);setSearch('');setFormat('All');goCourses()}
 const filtered=COURSES.filter(c=>(cat==='Sob'||c.category===cat)&&(format==='All'||c.type===format)&&[c.title,c.category,c.instructor,c.type].join(' ').toLowerCase().includes(search.toLowerCase().trim()))
 const ordered=[...filtered].sort((a,b)=>sort==='price'?a.price-b.price:sort==='rating'?b.rating-a.rating:0)
 const showInstructor=name=>{
  const instructor=INSTRUCTORS.find(i=>i.name===name)
  if(instructor) setSelectedInstructor(instructor)
  else {setSearch(name);setCat('Sob');setFormat('All');goCourses()}
 }
 return <main className="market-home">
  <div className="container market-hero-wrap"><section className="market-hero">
   <div className="market-hero-copy">
    <span className="hero-kicker"><span/>A LITTLE LEARNING. A BIG NEW BEGINNING.</span>
    <h1>হাতে-কলমে শেখো।<br/><em>নিজের গল্প গড়ো।</em><span className="headline-period" aria-hidden="true">✳</span></h1>
    <p>শুধু দেখেই নয়, কাজ করেই শেখা। অভিজ্ঞ মানুষের সঙ্গে<br className="desktop-break"/> নতুন দক্ষতা গড়ো, নিজের আগামীটা সাজাও।</p>
    <form className="tw:mt-6 tw:max-w-xl" role="search" onSubmit={e=>{e.preventDefault();goCourses()}}>
     <label htmlFor="hero-course-search" className="tw:mb-2 tw:block tw:text-sm tw:font-semibold">আজ কী শিখতে চাও?</label>
     <div className="tw:join tw:w-full tw:shadow-sm"><input id="hero-course-search" name="q" type="search" aria-label="Search skills and courses" className="tw:input tw:input-lg tw:join-item tw:min-w-0 tw:flex-1 tw:bg-base-100 tw:text-base" value={search} onChange={e=>{setSearch(e.target.value);setCat('Sob')}} placeholder="কোর্স, স্কিল বা ইনস্ট্রাক্টর"/>
     <button className="tw:btn tw:btn-primary tw:btn-lg tw:join-item tw:shrink-0 tw:px-4 tw:text-sm" type="submit" aria-label="Search courses">খুঁজে নাও<Icon name="search" size={18}/></button></div>
    </form>
    <div className="market-popular"><span>একটু ঘুরে দেখো</span>{['Electrical','Web Development','Tailoring'].map(t=><button key={t} onClick={()=>chooseCategory(t)}>{t}</button>)}</div>
    <div className="hero-assurances"><span><Icon name="check" size={16}/>নিজের গতিতে শেখা</span><span><Icon name="check" size={16}/>হাতে-কলমে চর্চা</span></div>
   </div>
   <div className="market-hero-visual">
    <div className="visual-backdrop" aria-hidden="true"/>
    <div className="hero-main-photo"><img className="hero-workshop" src="/images/courses/electrical-workshop.png" alt="ইনস্ট্রাক্টরের সঙ্গে হাতে-কলমে ইলেকট্রিক্যাল ট্রেনিং" width="1536" height="1024" fetchpriority="high"/><span className="photo-caption"><Icon name="wrench" size={17}/>LESS SCROLLING. MORE DOING.</span></div>
    <div className="hero-mini-photo"><img src="/images/courses/tailoring-workshop.png" alt="হাতে-কলমে পোশাক তৈরি শেখার কর্মশালা" width="1536" height="1024"/><span>Make something<br/><b>that matters.</b></span></div>
    <div className="hero-photo-label"><span className="photo-label-icon"><Icon name="shield" size={24}/></span><div><b>শেখার আসল আনন্দ</b><span>যখন নিজেই করতে পারো।</span></div></div>
    <button className="floating-lesson tw:card tw:card-border tw:absolute tw:flex-row tw:bg-base-100" onClick={onLive}><span className="lesson-play"><Icon name="play" size={19}/></span><span><small>একটি ডেমো ক্লাস দেখে নাও</small><b>Electrical Wiring Workshop</b><progress className="tw:progress tw:mt-2 tw:h-1.5" value="68" max="100" aria-label="Demo lesson progress"/></span><span className="tw:badge tw:badge-ghost tw:badge-sm">Demo</span></button>
   </div>
  </section>
  <div className="learning-facts"><span className="facts-intro">ছোট শুরু।<br/><b>বড় সম্ভাবনা।</b></span><span><b>0{CATEGORIES.length-1}</b><small>শেখার বিষয়</small></span><span><b>0{COURSES.length}</b><small>কোর্সের সংগ্রহ</small></span><span><b>0{INSTRUCTORS.length}</b><small>অভিজ্ঞ ইনস্ট্রাক্টর</small></span><div><span><Icon name="play" size={17}/>Live classes</span><span><Icon name="book" size={17}/>Recorded lessons</span></div></div>
  </div>

  <section className="container skill-section" aria-label="Browse by skill"><div className="skill-grid">{skills.map(s=><button key={s.name} className={'skill-tile '+(cat===s.name?'selected':'')} onClick={()=>chooseCategory(s.name)}><Icon name={s.icon} size={28}/><span>{s.label}</span></button>)}</div></section>

  <section className="container learning-paths" aria-labelledby="path-heading">
   <div className="market-section-heading"><div><span className="eyebrow">A DIRECTION THAT FEELS LIKE YOU</span><h2 id="path-heading">কোন পথে এগোতে চাও?</h2></div><p>হাতের কাজ থেকে ডিজিটাল দুনিয়া।<br/>শুরুটা হোক তোমার পছন্দে।</p></div>
   <div className="path-grid"><div className="path-card path-craft"><div><span className="path-label">THE HANDS-ON PATH</span><h3>নিজের হাতে<br/>কিছু গড়ার আনন্দ।</h3><p>বাস্তব কাজে লাগে, এমন দক্ষতা শেখো।</p><div className="path-links"><button onClick={()=>chooseCategory('Electrical')}>Electrical</button><button onClick={()=>chooseCategory('Tailoring')}>Tailoring</button><button onClick={()=>chooseCategory('Plumbing')}>Plumbing</button></div></div><div className="path-art" aria-hidden="true"><Icon name="wrench" size={92}/><Icon name="scissors" size={46}/><span>made<br/>by you.</span></div></div>
   <div className="path-card path-digital"><div><span className="path-label">THE DIGITAL PATH</span><h3>ভাবনাকে নিয়ে যাও<br/>পর্দার ওপারে।</h3><p>কোড, ডিজাইন আর ডিজিটাল স্কিল।</p><div className="path-links"><button onClick={()=>chooseCategory('Web Development')}>Web & App</button><button onClick={()=>chooseCategory('Graphics')}>Design</button></div></div><div className="path-art" aria-hidden="true"><Icon name="code" size={92}/><span>create.<br/>build.<br/>repeat.</span></div></div></div>
  </section>

  <section className="container marketplace-catalog" id="courses">
   <div className="market-section-heading"><div><span className="eyebrow">YOUR NEXT SKILL STARTS HERE</span><h2>খুঁজে নাও তোমার শেখার সঙ্গী।</h2><p>অভিজ্ঞ ইনস্ট্রাক্টরের কোর্স, তোমার পছন্দ আর বাজেট অনুযায়ী।</p></div><button className="browse-all" onClick={()=>{setCat('Sob');setSearch('');setFormat('All');setSort('recommended')}}>Explore all courses</button></div>
   <div className="tw:mb-5 tw:flex tw:flex-col tw:gap-5 tw:border-b tw:border-base-300 tw:pb-5"><div className="tw:flex tw:flex-wrap tw:gap-2">{CATEGORIES.map(c=><button key={c} aria-pressed={cat===c} className={'tw:btn tw:btn-sm tw:rounded-full '+(cat===c?'tw:btn-neutral':'')} onClick={()=>{setCat(c);setSearch('')}}>{c==='Sob'?'All skills':c}</button>)}</div><div className="tw:flex tw:flex-wrap tw:gap-4 tw:md:justify-end"><label className="tw:flex tw:min-w-36 tw:flex-1 tw:flex-col tw:gap-1 tw:text-sm tw:md:flex-none">Format<select className="tw:select tw:select-sm tw:w-full tw:md:w-40" value={format} onChange={e=>setFormat(e.target.value)}><option value="All">All formats</option><option value="Live">Live classes</option><option value="Recorded">Recorded</option></select></label><label className="tw:flex tw:min-w-36 tw:flex-1 tw:flex-col tw:gap-1 tw:text-sm tw:md:flex-none">Sort by<select className="tw:select tw:select-sm tw:w-full tw:md:w-44" value={sort} onChange={e=>setSort(e.target.value)}><option value="recommended">Recommended</option><option value="rating">Top rated</option><option value="price">Price: low to high</option></select></label></div></div>
   <div className="catalog-result-line"><span>{ordered.length} courses available{search&&<> for “{search}”</>}</span>{(search||cat!=='Sob'||format!=='All')&&<button onClick={()=>{setSearch('');setCat('Sob');setFormat('All')}}>Clear filters</button>}</div>
   <div className="market-course-grid">{ordered.map(c=><CourseCard key={c.id} course={c} onEnroll={setSelectedCourse} onInstructor={showInstructor}/>)}</div>
   {!ordered.length&&<div className="catalog-empty"><Icon name="search" size={36}/><h3>এই খোঁজে কোনো কোর্স পাওয়া যায়নি</h3><p>অন্য স্কিল লিখে খোঁজো, অথবা সব কোর্স দেখো।</p><button className="tw:btn" onClick={()=>{setSearch('');setCat('Sob');setFormat('All')}}>Show all courses</button></div>}
  </section>

  <section className="container market-benefits-wrap"><div className="market-benefits"><div className="benefit-intro"><BrandLogo className="tw:w-56"/><h2>শুধু কোর্স নয়।<br/>কাজে লাগার মতো দক্ষতা।</h2><p>নিজের গতিতে শেখো। প্রশ্ন করো সরাসরি। প্রতিদিন একটু একটু করে দক্ষ হয়ে ওঠো।</p><button className="tw:btn" onClick={()=>onNavigate('student-register')}>Start your learning journey</button></div><div className="benefit-list"><div><Icon name="shield" size={28}/><h3>Find your instructor</h3><p>অভিজ্ঞতা, রেটিং আর কোর্স দেখে নিজের ইনস্ট্রাক্টর বেছে নাও।</p></div><div><Icon name="play" size={28}/><h3>Learn your way</h3><p>লাইভ ক্লাসে সরাসরি শেখো, অথবা রেকর্ডেড লেসন দেখো সুবিধামতো।</p></div><div><Icon name="wrench" size={28}/><h3>Put it into practice</h3><p>হাতে-কলমে কাজ শেখো—বাস্তব জীবনে কাজে লাগানোর জন্য।</p></div><div><Icon name="book" size={28}/><h3>One skill at a time</h3><p>বেসিক থেকে শুরু করো। নিজের পরবর্তী লক্ষ্যে এগিয়ে যাও।</p></div></div></div></section>

  <section className="container market-instructors" id="instructors"><div className="market-section-heading"><div><span className="eyebrow">MEET YOUR NEXT MENTOR</span><h2>যাঁরা কাজ জানেন, তাঁরাই শেখান।</h2></div><button className="browse-all" onClick={()=>onNavigate('instructor-register')}>Teach on Karigori</button></div><div className="market-instructor-grid">{INSTRUCTORS.map((i,index)=><button className="market-instructor-card" key={i.id} onClick={()=>setSelectedInstructor(i)}><div className="mentor-image"><img src={'/images/courses/'+['electrical-workshop.png','tailoring-workshop.png','mobile-workshop.png','digital-workshop.png'][index]} alt={i.expertise+' workshop'} width="768" height="512" loading="lazy"/><span className="mentor-specialty">{i.expertise}</span></div><div className="mentor-copy"><span className="avatar-sm" style={{background:i.color}}>{i.initials}</span><div><h3>{i.name}</h3><span>{i.courses} courses</span></div><b><Icon name="star" size={14}/>{i.rating.toFixed(1)}</b></div></button>)}</div></section>

  <section className="container market-teacher-wrap"><div className="market-teacher-banner"><div><span className="eyebrow">TURN YOUR EXPERIENCE INTO OPPORTUNITY</span><h2>তোমার জানা কাজটাই<br/>কারও নতুন শুরু হতে পারে।</h2><p>কোর্স তৈরি করো। শিক্ষার্থী খুঁজে নাও। নিজের শর্তে শেখাও।</p><button onClick={()=>onNavigate('instructor-register')}>Become an instructor</button></div><div className="teacher-note"><Icon name="users" size={38}/><strong>তুমি শেখাবে।<br/><em>আমরা পাশে থাকব।</em></strong><span>Course tools · Live classes · Instructor dashboard</span></div></div></section>

  <Modal open={!!selectedCourse} onClose={()=>setSelectedCourse(null)} title={selectedCourse?.title || 'Course details'}><div className="course-detail-modal tw:space-y-4">{selectedCourse&&<><img src={'/images/courses/'+coursePhotos[selectedCourse.category]} alt={selectedCourse.category+' workshop'} width="768" height="512"/><p><b>{selectedCourse.instructor}</b> · {selectedCourse.category}</p><div className="course-detail-facts"><span>{selectedCourse.type} course</span><span>{selectedCourse.level}</span><span>{selectedCourse.lessons} lessons</span><span>{selectedCourse.duration}</span></div><p><b>{selectedCourse.rating} / 5</b> · {selectedCourse.reviews.toLocaleString()} reviews</p><div className="detail-price"><b>৳{selectedCourse.price.toLocaleString()}</b><s>৳{selectedCourse.oldPrice.toLocaleString()}</s></div><button className="tw:btn tw:w-full" onClick={()=>onEnroll(selectedCourse)}>Register to enroll</button></>}</div></Modal>
  <Modal open={!!selectedInstructor} onClose={()=>setSelectedInstructor(null)} title={selectedInstructor?.name || 'Instructor profile'}>{selectedInstructor&&<div className="mentor-detail"><div className="avatar-lg" style={{background:selectedInstructor.color}}>{selectedInstructor.initials}</div><h3>{selectedInstructor.expertise}</h3><p>{selectedInstructor.rating} / 5 rating · {selectedInstructor.courses} courses</p><p>{selectedInstructor.students.toLocaleString()} learners</p><button className="tw:btn tw:w-full" onClick={()=>{setSearch(selectedInstructor.name);setCat('Sob');setFormat('All');setSelectedInstructor(null);goCourses()}}>View instructor courses</button></div>}</Modal>
 </main>
}
