import React, { useState } from 'react'
import Modal from './Modal.jsx'
import Icon from './Icon.jsx'
import { CATEGORIES } from '../data/mockData.js'

function Field({label,children}) {
 return <label className="tw:flex tw:flex-col tw:gap-2 tw:text-sm tw:font-medium">{label}{children}</label>
}
const inputClass='tw:input tw:w-full'
const selectClass='tw:select tw:w-full'

export default function RegistrationPage({mode,onNavigate,onDemo}) {
 const instructor=mode==='instructor'
 const [done,setDone]=useState(false)
 const [showDemo,setShowDemo]=useState(false)
 if(done) return <main className="container tw:py-12"><div className="tw:card tw:card-border tw:mx-auto tw:max-w-lg tw:bg-base-100 tw:text-center tw:shadow-sm"><div className="tw:card-body tw:items-center tw:gap-5 tw:p-8"><span className="tw:grid tw:size-16 tw:place-items-center tw:rounded-full tw:bg-base-200"><Icon name="check" size={30}/></span><span className="tw:badge">Demo preview</span><h1 className="tw:text-2xl tw:font-semibold">{instructor?'শেখানোর প্রস্তুতি সম্পন্ন।':'শেখার প্রস্তুতি সম্পন্ন।'}</h1><p className="tw:text-sm tw:text-base-content/65">ডেমোতে পরের ধাপটি ঘুরে দেখো।</p><button className="tw:btn tw:btn-primary tw:w-full" onClick={onDemo}>Explore the demo dashboard</button><button className="tw:btn tw:btn-ghost" onClick={()=>onNavigate('home')}>Back to home</button></div></div></main>
 return <main className="container tw:py-10 tw:lg:py-14">
  <div className="tw:mb-6 tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3"><button className="tw:btn tw:btn-ghost tw:btn-sm" onClick={()=>onNavigate('home')}>Back to home</button><span className="tw:badge tw:badge-outline">Karigori Shikkha / {instructor?'Instructor':'Learner'}</span></div>
  <div className="tw:grid tw:gap-7 tw:lg:grid-cols-[.85fr_1.15fr]">
   <aside data-theme="karigori-dark" className="tw:card tw:order-2 tw:overflow-hidden tw:bg-base-100 tw:text-base-content tw:lg:order-none">
    <div className="tw:card-body tw:gap-6 tw:p-7 tw:md:p-10"><span className="tw:badge tw:badge-outline tw:text-xs">A NEW CHAPTER STARTS HERE</span><h1 className="tw:text-3xl tw:font-bold tw:leading-relaxed tw:tracking-tight tw:md:text-4xl">{instructor?<>তোমার জানা কাজটাই<br/>কারও নতুন শুরু।</>:<>ছোট্ট একটি শুরু।<br/>বড় হওয়ার সুযোগ।</>}</h1><p className="tw:text-base tw:leading-loose tw:text-base-content/75">{instructor?'নিজের অভিজ্ঞতা দিয়ে কোর্স তৈরি করো। শিক্ষার্থীদের হাতে-কলমে শেখাও, নিজের পরিচয় গড়ো।':'অভিজ্ঞ মানুষের সঙ্গে কাজ করে শেখো। তোমার সময়, পছন্দ আর লক্ষ্যে এগিয়ে চলো।'}</p><div className="tw:space-y-4 tw:text-sm">{(instructor?['নিজের কোর্স ও মূল্য নির্ধারণ','লাইভ ক্লাস ও কোর্স পরিচালনা','এক জায়গায় শিক্ষার্থীদের দেখাশোনা']:['লাইভ ও রেকর্ডেড কোর্স','বাংলায় হাতে-কলমে শেখা','নিজের গতিতে নতুন দক্ষতা']).map(t=><div className="tw:flex tw:items-center tw:gap-3" key={t}><Icon name="check" size={19}/><span>{t}</span></div>)}</div><div className="tw:mt-auto tw:pt-6"><img className="tw:aspect-[1.55] tw:w-full tw:rounded-2xl tw:object-cover" src={'/images/courses/'+(instructor?'tailoring-workshop.png':'electrical-workshop.png')} alt={instructor?'হাতে-কলমে শেখানোর কর্মশালা':'ইনস্ট্রাক্টরের সঙ্গে শেখা'} width="768" height="512"/></div></div>
   </aside>
   <section className="tw:card tw:card-border tw:order-1 tw:bg-base-100 tw:shadow-sm tw:lg:order-none">
    <div className="tw:card-body tw:gap-6 tw:p-6 tw:md:p-9"><div><span className="tw:badge tw:badge-ghost tw:mb-3">{instructor?'শেখাতে চাই':'শিখতে চাই'}</span><h2 className="tw:text-2xl tw:font-semibold">{instructor?'ইনস্ট্রাক্টর হিসেবে যোগ দাও':'তোমার শেখার যাত্রা শুরু হোক'}</h2><p className="tw:mt-2 tw:text-sm tw:leading-relaxed tw:text-base-content/65">তোমার পরিচয় ও আগ্রহের বিষয়গুলো জানাও।</p></div>
     <div className="tw:alert tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:border-base-300 tw:bg-base-200 tw:text-sm"><span className="tw:flex tw:items-center tw:gap-2"><Icon name="play" size={17}/>আগে ঘুরে দেখতে চাও?</span><button className="tw:btn tw:btn-sm" type="button" onClick={()=>setShowDemo(true)}>Explore demo</button></div>
     <form className="tw:space-y-5" onSubmit={e=>{e.preventDefault();setDone(true);window.scrollTo({top:0,behavior:'instant'})}}>
      <fieldset className="tw:fieldset tw:gap-5 tw:border-0 tw:p-0"><legend className="tw:fieldset-legend tw:pb-3 tw:text-sm">Personal details</legend>
       <Field label="Full name"><input className={inputClass} name="name" autoComplete="name" required placeholder="তোমার নাম"/></Field>
       <div className="tw:grid tw:gap-5 tw:sm:grid-cols-2"><Field label="Mobile number"><input className={inputClass} name="mobile" type="tel" autoComplete="tel" required placeholder="01XXXXXXXXX"/></Field><Field label="Email address"><input className={inputClass} name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></Field></div>
       <Field label="Password"><input className={inputClass} name="password" type="password" autoComplete="new-password" required placeholder="একটি পাসওয়ার্ড দাও"/></Field>
      </fieldset>
      <fieldset className="tw:fieldset tw:gap-5 tw:border-x-0 tw:border-t tw:border-b-0 tw:border-base-300 tw:px-0 tw:pt-4 tw:pb-0"><legend className="tw:fieldset-legend tw:text-sm">{instructor?'Your teaching profile':'Your learning interests'}</legend>
       <div className="tw:grid tw:gap-5 tw:sm:grid-cols-2"><Field label={instructor?'Expertise':'What would you like to learn?'}><select className={selectClass} name="skill">{CATEGORIES.slice(1).map(c=><option key={c}>{c}</option>)}</select></Field><Field label={instructor?'Experience':'District'}><select className={selectClass} name={instructor?'experience':'district'}>{(instructor?['1–2 years','3–5 years','5+ years']:['Dhaka','Chattogram','Rangpur','Khulna','Sylhet']).map(v=><option key={v}>{v}</option>)}</select></Field></div>
       <fieldset className="tw:fieldset tw:rounded-xl tw:border tw:border-base-300 tw:bg-base-200/60 tw:p-4"><legend className="tw:fieldset-legend tw:text-sm">{instructor?'Teaching formats':'Preferred learning format'}</legend><div className="tw:flex tw:flex-wrap tw:gap-4">{(instructor?['Live class','Recorded course','Offline workshop']:['Live class','Recorded course','Both']).map((v,i)=><label key={v} className="tw:flex tw:flex-row tw:items-center tw:gap-2 tw:text-sm tw:font-normal"><input className={instructor?'tw:checkbox tw:checkbox-sm':'tw:radio tw:radio-sm'} type={instructor?'checkbox':'radio'} name="format" value={v} defaultChecked={!instructor&&i===0}/>{v}</label>)}</div></fieldset>
       {instructor&&<><Field label="Portfolio link"><input className={inputClass} name="portfolio" placeholder="তোমার কাজের লিংক"/></Field><Field label="About you"><textarea className="tw:textarea tw:min-h-28 tw:w-full" name="bio" placeholder="তোমার অভিজ্ঞতা ও শেখানোর আগ্রহ সম্পর্কে লিখো" rows={3}/></Field></>}
      </fieldset>
      <label className="tw:flex tw:flex-row tw:items-start tw:gap-3 tw:text-sm tw:font-normal tw:leading-relaxed"><input className="tw:checkbox tw:checkbox-sm tw:mt-0.5 tw:shrink-0" type="checkbox" required/>{instructor?'আমি যাচাইয়ের জন্য আমার দেওয়া তথ্য ব্যবহারে সম্মত।':'আমি প্ল্যাটফর্মের শর্তাবলি মেনে নিচ্ছি।'}</label>
      <button className="tw:btn tw:btn-primary tw:w-full" type="submit">{instructor?'Apply as an instructor':'Create learner account'}</button>
     </form>
     <p className="tw:text-center tw:text-sm tw:leading-loose tw:text-base-content/65">{instructor?'শিক্ষার্থী হিসেবে শিখতে চাও?':'নিজের দক্ষতা দিয়ে শেখাতে চাও?'} <button className="tw:btn tw:btn-link tw:h-auto tw:min-h-0 tw:px-1 tw:text-sm tw:text-base-content" onClick={()=>onNavigate(instructor?'student-register':'instructor-register')}>{instructor?'Join as a learner':'Become an instructor'}</button></p>
    </div>
   </section>
  </div>
  <Modal open={showDemo} onClose={()=>setShowDemo(false)} title="Explore Karigori Shikkha" subtitle="ডেমো দেখতে কোনো ফর্ম পূরণ করতে হবে না।"><p className="tw:text-sm tw:leading-loose tw:text-base-content/70">ইনস্ট্রাক্টর ড্যাশবোর্ড, কোর্স ম্যানেজমেন্ট ও লাইভ ক্লাস ঘুরে দেখো।</p><button className="tw:btn tw:w-full" onClick={onDemo}>Open demo dashboard</button></Modal>
 </main>
}
