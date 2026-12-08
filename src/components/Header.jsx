import React from 'react'
import Icon from './Icon.jsx'
import BrandLogo from './BrandLogo.jsx'
import { CATEGORIES } from '../data/mockData.js'
import { useLanguage } from '../context/LanguageContext.jsx'
export default function Header({onNavigate,onDemoLogin,onDashboard,onBrowse,query,setQuery,user,profile,onLogout}) {
 const { lang, toggleLang, t } = useLanguage()
 return <header className="tw:sticky tw:top-0 tw:z-50 tw:border-b tw:border-base-300 tw:bg-base-100/95 tw:backdrop-blur">
  <div className="container">
   <div className="tw:navbar tw:flex-wrap tw:gap-4 tw:px-0 tw:py-4 tw:lg:flex-nowrap">
    <div className="tw:navbar-start tw:w-auto tw:shrink-0">
     <button className="tw:btn tw:btn-ghost tw:h-auto tw:min-h-0 tw:shrink-0 tw:p-0" onClick={()=>onNavigate('home')} aria-label="Karigori Shikkha home"><BrandLogo className="tw:w-44 tw:sm:w-56"/></button>
    </div>
    <div className="tw:navbar-center tw:order-3 tw:w-full tw:flex-1 tw:lg:order-none">
     <form className="tw:w-full tw:lg:max-w-md" role="search" onSubmit={e=>{e.preventDefault();onBrowse('Sob',query)}}>
      <label htmlFor="header-course-search" className="tw:sr-only">Search all courses</label>
      <div className="tw:join tw:w-full">
      <input id="header-course-search" name="q" type="search" className="tw:input tw:join-item tw:min-w-0 tw:flex-1 tw:bg-base-200 tw:text-sm" placeholder={t('কোর্স বা ইনস্ট্রাক্টর খুঁজুন', 'Search courses or instructors')} value={query} onChange={e=>setQuery(e.target.value)}/>
      <button className="tw:btn tw:join-item tw:btn-square" type="submit" aria-label="Find courses"><Icon name="search"/></button>
      </div>
     </form>
    </div>
    <nav className="tw:navbar-end tw:ml-auto tw:w-auto tw:gap-2" aria-label="Main navigation">
     <button className="tw:btn tw:btn-outline tw:btn-sm tw:font-semibold" onClick={toggleLang} aria-label="Switch language" title={t('Switch to English', 'বাংলায় দেখুন')}>
      {lang === 'bn' ? 'EN' : 'বাংলা'}
     </button>
     <button className="tw:btn tw:btn-ghost tw:hidden tw:text-sm tw:xl:inline-flex" onClick={()=>onNavigate('instructor-register')}>{t('ইনস্ট্রাক্টর হোন', 'Become an instructor')}</button>
     {user ? (
      <>
       <span className="tw:badge tw:badge-ghost tw:hidden tw:sm:inline-flex">{profile?.name || user.displayName || user.email}</span>
       <button className="tw:btn tw:btn-ghost tw:btn-sm tw:hidden tw:lg:inline-flex" onClick={onDashboard}>{t('ড্যাশবোর্ড', 'Dashboard')}</button>
       <button className="tw:btn tw:btn-outline tw:btn-sm" onClick={onLogout}>{t('সাইন আউট', 'Sign out')}</button>
      </>
     ) : (
      <>
       <button className="tw:btn tw:btn-ghost tw:btn-sm" onClick={onDemoLogin}>{t('সাইন ইন', 'Sign in')}</button>
       <button className="tw:btn tw:btn-ghost tw:btn-sm tw:hidden tw:lg:inline-flex" onClick={onDashboard}>{t('ড্যাশবোর্ড', 'Dashboard')}</button>
       <button className="tw:btn tw:btn-sm" onClick={()=>onNavigate('student-register')}>{t('যোগ দিন', 'Join')}</button>
      </>
     )}
    </nav>
   </div>
  </div>
  <nav className="tw:border-t tw:border-base-300" aria-label="Course categories"><div className="container tw:flex tw:gap-6 tw:overflow-x-auto tw:py-3 tw:[scrollbar-width:none] tw:[&::-webkit-scrollbar]:hidden">
   <button className="tw:shrink-0 tw:text-sm tw:font-semibold tw:hover:underline" onClick={()=>onBrowse('Sob')}>{t('সব দক্ষতা দেখুন', 'Explore all skills')}</button>
   {CATEGORIES.slice(1).map(c=><button className="tw:shrink-0 tw:text-sm tw:text-base-content/70 tw:hover:text-base-content tw:hover:underline" key={c} onClick={()=>onBrowse(c)}>{c}</button>)}
  </div></nav>
 </header>
}
