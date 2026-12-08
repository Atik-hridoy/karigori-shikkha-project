import React, { useEffect, useState } from 'react'
import CourseCard, { coursePhotos } from '../components/CourseCard.jsx'
import Icon from '../components/Icon.jsx'
import BrandLogo from '../components/BrandLogo.jsx'
import Modal from '../components/Modal.jsx'
import { COURSES, CATEGORIES, INSTRUCTORS } from '../data/mockData.js'
import { useLanguage } from '../context/LanguageContext.jsx'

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
 const { t } = useLanguage()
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
    <span className="hero-kicker"><span/>{t('ছোট্ট শেখা। বড় নতুন শুরু।', 'A LITTLE LEARNING. A BIG NEW BEGINNING.')}</span>
    <h1>{t('হাতে-কলমে শেখো।', 'Learn by doing.')}<br/><em>{t('নিজের গল্প গড়ো।', 'Build your own story.')}</em><span className="headline-period" aria-hidden="true">✳</span></h1>
    <p>{t('শুধু দেখেই নয়, কাজ করেই শেখা। অভিজ্ঞ মানুষের সঙ্গে', 'Not just watching, learn by doing. With experienced mentors')}<br className="desktop-break"/> {t('নতুন দক্ষতা গড়ো, নিজের আগামীটা সাজাও।', 'build new skills and shape your future.')}</p>
    <form className="tw:mt-6 tw:max-w-xl" role="search" onSubmit={e=>{e.preventDefault();goCourses()}}>
     <label htmlFor="hero-course-search" className="tw:mb-2 tw:block tw:text-sm tw:font-semibold">{t('আজ কী শিখতে চাও?', 'What do you want to learn today?')}</label>
     <div className="tw:join tw:w-full tw:shadow-sm"><input id="hero-course-search" name="q" type="search" aria-label="Search skills and courses" className="tw:input tw:input-lg tw:join-item tw:min-w-0 tw:flex-1 tw:bg-base-100 tw:text-base" value={search} onChange={e=>{setSearch(e.target.value);setCat('Sob')}} placeholder={t('কোর্স, স্কিল বা ইনস্ট্রাক্টর', 'Course, skill or instructor')}/>
     <button className="tw:btn tw:btn-primary tw:btn-lg tw:join-item tw:shrink-0 tw:px-4 tw:text-sm" type="submit" aria-label="Search courses">{t('খুঁজে নাও', 'Search')}<Icon name="search" size={18}/></button></div>
    </form>
    <div className="market-popular"><span>{t('একটু ঘুরে দেখো', 'Popular')}</span>{['Electrical','Web Development','Tailoring'].map(item=><button key={item} onClick={()=>chooseCategory(item)}>{item}</button>)}</div>
    <div className="hero-assurances"><span><Icon name="check" size={16}/>{t('নিজের গতিতে শেখা', 'Learn at your own pace')}</span><span><Icon name="check" size={16}/>{t('হাতে-কলমে চর্চা', 'Hands-on practice')}</span></div>
   </div>
   <div className="market-hero-visual">
    <div className="visual-backdrop" aria-hidden="true"/>
    <div className="hero-main-photo"><img className="hero-workshop" src="/images/courses/electrical-workshop.png" alt="ইনস্ট্রাক্টরের সঙ্গে হাতে-কলমে ইলেকট্রিক্যাল ট্রেনিং" width="1536" height="1024" fetchpriority="high"/><span className="photo-caption"><Icon name="wrench" size={17}/>{t('কম স্ক্রলিং। বেশি কাজ।', 'LESS SCROLLING. MORE DOING.')}</span></div>
    <div className="hero-mini-photo"><img src="/images/courses/tailoring-workshop.png" alt="হাতে-কলমে পোশাক তৈরি শেখার কর্মশালা" width="1536" height="1024"/><span>{t('তৈরি করো এমন কিছু', 'Make something')}<br/><b>{t('যা কাজে লাগে।', 'that matters.')}</b></span></div>
    <div className="hero-photo-label"><span className="photo-label-icon"><Icon name="shield" size={24}/></span><div><b>{t('শেখার আসল আনন্দ', 'The real joy of learning')}</b><span>{t('যখন নিজেই করতে পারো।', 'When you can do it yourself.')}</span></div></div>
    <button className="floating-lesson tw:card tw:card-border tw:absolute tw:flex-row tw:bg-base-100" onClick={onLive}><span className="lesson-play"><Icon name="play" size={19}/></span><span><small>{t('একটি ডেমো ক্লাস দেখে নাও', 'Watch a demo class')}</small><b>Electrical Wiring Workshop</b><progress className="tw:progress tw:mt-2 tw:h-1.5" value="68" max="100" aria-label="Demo lesson progress"/></span><span className="tw:badge tw:badge-ghost tw:badge-sm">{t('ডেমো', 'Demo')}</span></button>
   </div>
  </section>
  <div className="learning-facts"><span className="facts-intro">{t('ছোট শুরু।', 'Small start.')}<br/><b>{t('বড় সম্ভাবনা।', 'Big possibilities.')}</b></span><span><b>0{CATEGORIES.length-1}</b><small>{t('শেখার বিষয়', 'Skill areas')}</small></span><span><b>0{COURSES.length}</b><small>{t('কোর্সের সংগ্রহ', 'Courses')}</small></span><span><b>0{INSTRUCTORS.length}</b><small>{t('অভিজ্ঞ ইনস্ট্রাক্টর', 'Expert instructors')}</small></span><div><span><Icon name="play" size={17}/>{t('লাইভ ক্লাস', 'Live classes')}</span><span><Icon name="book" size={17}/>{t('রেকর্ডেড লেসন', 'Recorded lessons')}</span></div></div>
  </div>

  <section className="container skill-section" aria-label="Browse by skill"><div className="skill-grid">{skills.map(s=><button key={s.name} className={'skill-tile '+(cat===s.name?'selected':'')} onClick={()=>chooseCategory(s.name)}><Icon name={s.icon} size={28}/><span>{s.label}</span></button>)}</div></section>

  <section className="container learning-paths" aria-labelledby="path-heading">
   <div className="market-section-heading"><div><span className="eyebrow">{t('আপনার পছন্দের দিক', 'A DIRECTION THAT FEELS LIKE YOU')}</span><h2 id="path-heading">{t('কোন পথে এগোতে চাও?', 'Which path do you want to take?')}</h2></div><p>{t('হাতের কাজ থেকে ডিজিটাল দুনিয়া।', 'From hands-on craft to the digital world.')}<br/>{t('শুরুটা হোক তোমার পছন্দে।', 'Start with what you love.')}</p></div>
   <div className="path-grid"><div className="path-card path-craft"><div><span className="path-label">{t('হাতে-কলমে পথ', 'THE HANDS-ON PATH')}</span><h3>{t('নিজের হাতে', 'The joy of building')}<br/>{t('কিছু গড়ার আনন্দ।', 'with your own hands.')}</h3><p>{t('বাস্তব কাজে লাগে, এমন দক্ষতা শেখো।', 'Learn practical skills used in real life.')}</p><div className="path-links"><button onClick={()=>chooseCategory('Electrical')}>Electrical</button><button onClick={()=>chooseCategory('Tailoring')}>Tailoring</button><button onClick={()=>chooseCategory('Plumbing')}>Plumbing</button></div></div><div className="path-art" aria-hidden="true"><Icon name="wrench" size={92}/><Icon name="scissors" size={46}/><span>made<br/>by you.</span></div></div>
   <div className="path-card path-digital"><div><span className="path-label">{t('ডিজিটাল পথ', 'THE DIGITAL PATH')}</span><h3>{t('ভাবনাকে নিয়ে যাও', 'Take your ideas')}<br/>{t('পর্দার ওপারে।', 'beyond the screen.')}</h3><p>{t('কোড, ডিজাইন আর ডিজিটাল স্কিল।', 'Code, design, and digital skills.')}</p><div className="path-links"><button onClick={()=>chooseCategory('Web Development')}>Web & App</button><button onClick={()=>chooseCategory('Graphics')}>Design</button></div></div><div className="path-art" aria-hidden="true"><Icon name="code" size={92}/><span>create.<br/>build.<br/>repeat.</span></div></div></div>
  </section>

  <section className="container marketplace-catalog" id="courses">
   <div className="market-section-heading"><div><span className="eyebrow">{t('আপনার পরবর্তী দক্ষতা এখান থেকেই শুরু', 'YOUR NEXT SKILL STARTS HERE')}</span><h2>{t('খুঁজে নাও তোমার শেখার সঙ্গী।', 'Find your learning companion.')}</h2><p>{t('অভিজ্ঞ ইনস্ট্রাক্টরের কোর্স, তোমার পছন্দ আর বাজেট অনুযায়ী।', 'Courses by experienced instructors, tailored to your choice and budget.')}</p></div><button className="browse-all" onClick={()=>{setCat('Sob');setSearch('');setFormat('All');setSort('recommended')}}>{t('সব কোর্স দেখুন', 'Explore all courses')}</button></div>
   <div className="tw:mb-5 tw:flex tw:flex-col tw:gap-5 tw:border-b tw:border-base-300 tw:pb-5"><div className="tw:flex tw:flex-wrap tw:gap-2">{CATEGORIES.map(c=><button key={c} aria-pressed={cat===c} className={'tw:btn tw:btn-sm tw:rounded-full '+(cat===c?'tw:btn-neutral':'')} onClick={()=>{setCat(c);setSearch('')}}>{c==='Sob'?t('সব দক্ষতা', 'All skills'):c}</button>)}</div><div className="tw:flex tw:flex-wrap tw:gap-4 tw:md:justify-end"><label className="tw:flex tw:min-w-36 tw:flex-1 tw:flex-col tw:gap-1 tw:text-sm tw:md:flex-none">{t('ধরন', 'Format')}<select className="tw:select tw:select-sm tw:w-full tw:md:w-40" value={format} onChange={e=>setFormat(e.target.value)}><option value="All">{t('সব ধরন', 'All formats')}</option><option value="Live">{t('লাইভ ক্লাস', 'Live classes')}</option><option value="Recorded">{t('রেকর্ডেড', 'Recorded')}</option></select></label><label className="tw:flex tw:min-w-36 tw:flex-1 tw:flex-col tw:gap-1 tw:text-sm tw:md:flex-none">{t('সাজান', 'Sort by')}<select className="tw:select tw:select-sm tw:w-full tw:md:w-44" value={sort} onChange={e=>setSort(e.target.value)}><option value="recommended">{t('প্রস্তাবিত', 'Recommended')}</option><option value="rating">{t('সেরা রেটিং', 'Top rated')}</option><option value="price">{t('দাম: কম থেকে বেশি', 'Price: low to high')}</option></select></label></div></div>
   <div className="catalog-result-line"><span>{ordered.length} {t('টি কোর্স পাওয়া যাচ্ছে', 'courses available')}{search&&<> {t('খোঁজ:', 'for')} “{search}”</>}</span>{(search||cat!=='Sob'||format!=='All')&&<button onClick={()=>{setSearch('');setCat('Sob');setFormat('All')}}>{t('ফিল্টার মুছুন', 'Clear filters')}</button>}</div>
   <div className="market-course-grid">{ordered.map(c=><CourseCard key={c.id} course={c} onEnroll={setSelectedCourse} onInstructor={showInstructor}/>)}</div>
   {!ordered.length&&<div className="catalog-empty"><Icon name="search" size={36}/><h3>{t('এই খোঁজে কোনো কোর্স পাওয়া যায়নি', 'No courses found for this search')}</h3><p>{t('অন্য স্কিল লিখে খোঁজো, অথবা সব কোর্স দেখো।', 'Try another skill, or view all courses.')}</p><button className="tw:btn" onClick={()=>{setSearch('');setCat('Sob');setFormat('All')}}>{t('সব কোর্স দেখুন', 'Show all courses')}</button></div>}
  </section>

  <section className="container market-benefits-wrap"><div className="market-benefits"><div className="benefit-intro"><BrandLogo className="tw:w-56"/><h2>{t('শুধু কোর্স নয়।', 'Not just courses.')}<br/>{t('কাজে লাগার মতো দক্ষতা।', 'Skills that actually work.')}</h2><p>{t('নিজের গতিতে শেখো। প্রশ্ন করো সরাসরি। প্রতিদিন একটু একটু করে দক্ষ হয়ে ওঠো।', 'Learn at your own pace. Ask questions directly. Grow a little more skilled every day.')}</p><button className="tw:btn" onClick={()=>onNavigate('student-register')}>{t('শেখার যাত্রা শুরু করুন', 'Start your learning journey')}</button></div><div className="benefit-list"><div><Icon name="shield" size={28}/><h3>{t('সেরা ইনস্ট্রাক্টর খুঁজুন', 'Find your instructor')}</h3><p>{t('অভিজ্ঞতা, রেটিং আর কোর্স দেখে নিজের ইনস্ট্রাক্টর বেছে নাও।', 'Choose your instructor by experience, ratings, and courses.')}</p></div><div><Icon name="play" size={28}/><h3>{t('নিজের মতো করে শিখুন', 'Learn your way')}</h3><p>{t('লাইভ ক্লাসে সরাসরি শেখো, অথবা রেকর্ডেড লেসন দেখো সুবিধামতো।', 'Join live classes or watch recorded lessons at your convenience.')}</p></div><div><Icon name="wrench" size={28}/><h3>{t('বাস্তবে প্রয়োগ করুন', 'Put it into practice')}</h3><p>{t('হাতে-কলমে কাজ শেখো—বাস্তব জীবনে কাজে লাগানোর জন্য।', 'Learn hands-on skills built for real-world work.')}</p></div><div><Icon name="book" size={28}/><h3>{t('ধাপে ধাপে দক্ষতা', 'One skill at a time')}</h3><p>{t('বেসিক থেকে শুরু করো। নিজের পরবর্তী লক্ষ্যে এগিয়ে যাও।', 'Start from the basics and move toward your next goal.')}</p></div></div></div></section>

  <section className="container market-instructors" id="instructors"><div className="market-section-heading"><div><span className="eyebrow">{t('আপনার পরবর্তী মেন্টর', 'MEET YOUR NEXT MENTOR')}</span><h2>{t('যাঁরা কাজ জানেন, তাঁরাই শেখান।', 'Learn from people who do the real work.')}</h2></div><button className="browse-all" onClick={()=>onNavigate('instructor-register')}>{t('কারিগরিতে শেখান', 'Teach on Karigori')}</button></div><div className="market-instructor-grid">{INSTRUCTORS.map((i,index)=><button className="market-instructor-card" key={i.id} onClick={()=>setSelectedInstructor(i)}><div className="mentor-image"><img src={'/images/courses/'+['electrical-workshop.png','tailoring-workshop.png','mobile-workshop.png','digital-workshop.png'][index]} alt={i.expertise+' workshop'} width="768" height="512" loading="lazy"/><span className="mentor-specialty">{i.expertise}</span></div><div className="mentor-copy"><span className="avatar-sm" style={{background:i.color}}>{i.initials}</span><div><h3>{i.name}</h3><span>{i.courses} {t('টি কোর্স', 'courses')}</span></div><b><Icon name="star" size={14}/>{i.rating.toFixed(1)}</b></div></button>)}</div></section>

  <section className="container market-teacher-wrap"><div className="market-teacher-banner"><div><span className="eyebrow">{t('অভিজ্ঞতাকে সুযোগে রূপান্তর করুন', 'TURN YOUR EXPERIENCE INTO OPPORTUNITY')}</span><h2>{t('তোমার জানা কাজটাই', 'The skill you know')}<br/>{t('কারও নতুন শুরু হতে পারে।', 'can be someone else’s new start.')}</h2><p>{t('কোর্স তৈরি করো। শিক্ষার্থী খুঁজে নাও। নিজের শর্তে শেখাও।', 'Create courses. Reach learners. Teach on your own terms.')}</p><button onClick={()=>onNavigate('instructor-register')}>{t('ইনস্ট্রাক্টর হোন', 'Become an instructor')}</button></div><div className="teacher-note"><Icon name="users" size={38}/><strong>{t('তুমি শেখাবে।', 'You teach.')}<br/><em>{t('আমরা পাশে থাকব।', 'We’ll support you.')}</em></strong><span>{t('কোর্স টুলস · লাইভ ক্লাস · ইনস্ট্রাক্টর ড্যাশবোর্ড', 'Course tools · Live classes · Instructor dashboard')}</span></div></div></section>

  <Modal open={!!selectedCourse} onClose={()=>setSelectedCourse(null)} title={selectedCourse?.title || t('কোর্সের বিবরণ', 'Course details')}><div className="course-detail-modal tw:space-y-4">{selectedCourse&&<><img src={'/images/courses/'+coursePhotos[selectedCourse.category]} alt={selectedCourse.category+' workshop'} width="768" height="512"/><p><b>{selectedCourse.instructor}</b> · {selectedCourse.category}</p><div className="course-detail-facts"><span>{selectedCourse.type} {t('কোর্স', 'course')}</span><span>{selectedCourse.level}</span><span>{selectedCourse.lessons} {t('টি লেসন', 'lessons')}</span><span>{selectedCourse.duration}</span></div><p><b>{selectedCourse.rating} / 5</b> · {selectedCourse.reviews.toLocaleString()} {t('টি রিভিউ', 'reviews')}</p><div className="detail-price"><b>৳{selectedCourse.price.toLocaleString()}</b><s>৳{selectedCourse.oldPrice.toLocaleString()}</s></div><button className="tw:btn tw:w-full" onClick={()=>onEnroll(selectedCourse)}>{t('ভর্তি হতে রেজিস্ট্রেশন করুন', 'Register to enroll')}</button></>}</div></Modal>
  <Modal open={!!selectedInstructor} onClose={()=>setSelectedInstructor(null)} title={selectedInstructor?.name || t('ইনস্ট্রাক্টর প্রোফাইল', 'Instructor profile')}>{selectedInstructor&&<div className="mentor-detail"><div className="avatar-lg" style={{background:selectedInstructor.color}}>{selectedInstructor.initials}</div><h3>{selectedInstructor.expertise}</h3><p>{selectedInstructor.rating} / 5 {t('রেটিং', 'rating')} · {selectedInstructor.courses} {t('টি কোর্স', 'courses')}</p><p>{selectedInstructor.students.toLocaleString()} {t('জন শিক্ষার্থী', 'learners')}</p><button className="tw:btn tw:w-full" onClick={()=>{setSearch(selectedInstructor.name);setCat('Sob');setFormat('All');setSelectedInstructor(null);goCourses()}}>{t('ইনস্ট্রাক্টরের কোর্স দেখুন', 'View instructor courses')}</button></div>}</Modal>
 </main>
}
