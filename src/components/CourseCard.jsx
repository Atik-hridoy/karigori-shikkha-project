import React, {useState} from 'react'
import Icon from './Icon.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
export const coursePhotos={Electrical:'electrical-workshop.png',Tailoring:'tailoring-workshop.png','Mobile Repair':'mobile-workshop.png','Web Development':'digital-workshop.png',Plumbing:'plumbing-workshop.png',Graphics:'digital-workshop.png','Digital Marketing':'digital-workshop.png'}
export default function CourseCard({course,onEnroll,onInstructor}) {
 const [saved,setSaved]=useState(false)
 const { t } = useLanguage()
 return <article className="tw:card tw:card-border tw:h-full tw:overflow-hidden tw:bg-base-100 tw:shadow-sm tw:transition-shadow tw:hover:shadow-md">
  <figure className="tw:relative tw:m-2 tw:mb-0 tw:aspect-[1.6] tw:overflow-hidden tw:rounded-xl">
   <button className="tw:block tw:h-full tw:w-full" onClick={()=>onEnroll?.(course)} aria-label={'View '+course.title}><img className="tw:h-full tw:w-full tw:object-cover" src={'/images/courses/'+coursePhotos[course.category]} alt={course.category+' practical skills workshop'} width="768" height="512" loading="lazy" decoding="async"/></button>
   <span className="tw:badge tw:absolute tw:bottom-3 tw:left-3 tw:border-0 tw:bg-base-100 tw:text-xs">{course.type==='Live'&&<span className="tw:size-1.5 tw:rounded-full tw:bg-success"/>}{course.type} course</span>
   <button className={'tw:btn tw:btn-circle tw:btn-sm tw:absolute tw:right-3 tw:top-3 '+(saved?'tw:bg-secondary tw:text-secondary-content':'tw:bg-base-100')} aria-label={(saved?'Unsave ':'Save ')+course.title} aria-pressed={saved} onClick={()=>setSaved(!saved)}><Icon name="heart" size={17} className={saved?'tw:fill-current':''}/></button>
  </figure>
  <div className="tw:card-body tw:gap-3 tw:p-5">
   <div className="tw:flex tw:items-center tw:justify-between tw:gap-2">
    <button className="tw:flex tw:min-w-0 tw:items-center tw:gap-2 tw:text-sm tw:hover:underline" onClick={()=>onInstructor?.(course.instructor)}><span className="tw:grid tw:size-7 tw:shrink-0 tw:place-items-center tw:rounded-full tw:bg-base-200 tw:text-[10px]">{course.instructor.split(' ').map(w=>w[0]).join('')}</span><span className="tw:truncate">{course.instructor}</span></button>
    <span className="tw:badge tw:badge-ghost tw:badge-sm tw:shrink-0"><Icon name="shield" size={12}/>{t('ভেরিফায়েড', 'Verified')}</span>
   </div>
   <button className="course-title tw:text-left tw:hover:underline tw:underline-offset-4" onClick={()=>onEnroll?.(course)}><h3 className="tw:card-title tw:min-h-14 tw:text-lg tw:font-semibold tw:leading-relaxed">{course.title}</h3></button>
   <div className="tw:flex tw:flex-wrap tw:gap-2"><span className="tw:badge tw:badge-ghost tw:badge-sm">{course.category}</span><span className="tw:badge tw:badge-outline tw:badge-sm">{course.level}</span></div>
   <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-1.5 tw:text-sm"><Icon name="star" size={15} className="tw:fill-current"/><b>{course.rating.toFixed(1)}</b><span className="tw:text-base-content/60">({course.reviews.toLocaleString()})</span><span className="tw:ml-auto tw:flex tw:items-center tw:gap-1 tw:text-xs tw:text-base-content/65"><Icon name="clock" size={14}/>{course.duration}</span></div>
   <div className="tw:card-actions tw:mt-auto tw:items-center tw:justify-between tw:border-t tw:border-base-300 tw:pt-4"><span className="tw:text-xs tw:text-base-content/65">{t('শুরু', 'From')} <strong className="tw:ml-1 tw:text-xl tw:font-bold tw:text-base-content">৳{course.price.toLocaleString()}</strong></span><button className="tw:btn tw:btn-sm" onClick={()=>onEnroll?.(course)}>{t('কোর্স দেখুন', 'View course')}</button></div>
  </div>
 </article>
}
