import React from 'react'
import BrandLogo from './BrandLogo.jsx'
import {CATEGORIES} from '../data/mockData.js'
export default function Footer({onNavigate,onBrowse,onDemoLogin}) {
 return <footer className="footer market-footer"><div className="container">
  <div className="footer-grid">
   <div className="footer-brand tw:col-span-2 tw:md:col-span-1"><button onClick={()=>onNavigate('home')} aria-label="Karigori Shikkha home"><BrandLogo className="tw:w-60"/></button><p>শেখা থেকে দক্ষতা।<br/>দক্ষতা থেকে নতুন সম্ভাবনা।</p><small>An Innovation Ark platform</small></div>
   <div><h3>Explore skills</h3>{CATEGORIES.slice(1,5).map(c=><button key={c} onClick={()=>onBrowse(c)}>{c}</button>)}</div>
   <div><h3>For learners</h3><button onClick={()=>onBrowse('Sob')}>Browse all courses</button><button onClick={()=>onNavigate('student-register')}>Join as a student</button><button onClick={onDemoLogin}>Explore the demo</button></div>
   <div><h3>For instructors</h3><button onClick={()=>onNavigate('instructor-register')}>Become an instructor</button><button onClick={()=>onNavigate('dashboard')}>Instructor dashboard</button><p>নিজের দক্ষতা ছড়িয়ে দিন।<br/>নিজের পরিচয় তৈরি করুন।</p></div>
  </div>
  <div className="footer-bottom"><span>© 2026 Karigori Shikkha · by Innovation Ark</span><div><span>বাংলাদেশ</span><b>৳ BDT</b><span>bKash · Nagad · Rocket</span></div></div>
 </div></footer>
}
