import React from 'react'
import BrandLogo from './BrandLogo.jsx'
import {CATEGORIES} from '../data/mockData.js'
import { useLanguage } from '../context/LanguageContext.jsx'
export default function Footer({onNavigate,onBrowse,onDemoLogin}) {
 const { t } = useLanguage()
 return <footer className="footer market-footer"><div className="container">
  <div className="footer-grid">
   <div className="footer-brand tw:col-span-2 tw:md:col-span-1"><button onClick={()=>onNavigate('home')} aria-label="Karigori Shikkha home"><BrandLogo className="tw:w-60"/></button><p>{t('শেখা থেকে দক্ষতা।', 'From learning to skill.')}<br/>{t('দক্ষতা থেকে নতুন সম্ভাবনা।', 'From skill to new possibilities.')}</p><small>{t('ইনোভেশন আর্ক-এর একটি প্ল্যাটফর্ম', 'An Innovation Ark platform')}</small></div>
   <div><h3>{t('দক্ষতা খুঁজুন', 'Explore skills')}</h3>{CATEGORIES.slice(1,5).map(c=><button key={c} onClick={()=>onBrowse(c)}>{c}</button>)}</div>
   <div><h3>{t('শিক্ষার্থীদের জন্য', 'For learners')}</h3><button onClick={()=>onBrowse('Sob')}>{t('সব কোর্স দেখুন', 'Browse all courses')}</button><button onClick={()=>onNavigate('student-register')}>{t('শিক্ষার্থী হিসেবে যোগ দিন', 'Join as a student')}</button><button onClick={onDemoLogin}>{t('ডেমো দেখুন', 'Explore the demo')}</button></div>
   <div><h3>{t('ইনস্ট্রাক্টরদের জন্য', 'For instructors')}</h3><button onClick={()=>onNavigate('instructor-register')}>{t('ইনস্ট্রাক্টর হোন', 'Become an instructor')}</button><button onClick={()=>onNavigate('dashboard')}>{t('ইনস্ট্রাক্টর ড্যাশবোর্ড', 'Instructor dashboard')}</button><p>{t('নিজের দক্ষতা ছড়িয়ে দিন।', 'Share your expertise.')}<br/>{t('নিজের পরিচয় তৈরি করুন।', 'Build your own identity.')}</p></div>
  </div>
  <div className="footer-bottom"><span>© 2026 Karigori Shikkha · by Innovation Ark</span><div><span>{t('বাংলাদেশ', 'Bangladesh')}</span><b>৳ BDT</b><span>bKash · Nagad · Rocket</span></div></div>
 </div></footer>
}
