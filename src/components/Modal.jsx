import React, { useEffect, useId, useRef } from 'react'
export default function Modal({ open, onClose, title, subtitle, children, width = 560 }) {
 const dialog=useRef(null)
 const titleId=useId()
 const descriptionId=useId()
 const close=useRef(onClose)
 close.current=onClose
 useEffect(()=>{
  const node=dialog.current
  if(open&&!node.open) node.showModal()
  else if(!open&&node.open) node.close()
 },[open])
 useEffect(()=>()=>{if(dialog.current?.open)dialog.current.close()},[])
 return <dialog ref={dialog} id={titleId+'-dialog'} className="tw:modal tw:modal-bottom tw:sm:modal-middle" aria-modal="true" aria-labelledby={titleId} aria-describedby={subtitle?descriptionId:undefined} onCancel={e=>{e.preventDefault();close.current?.()}} onClose={()=>{if(open)close.current?.()}}>
  <div className="tw:modal-box tw:w-[calc(100%-1.5rem)] tw:bg-base-100 tw:p-0" style={{maxWidth:width}}>
   <div className="tw:flex tw:items-start tw:justify-between tw:gap-4 tw:border-b tw:border-base-300 tw:px-6 tw:py-5"><div><h2 id={titleId} className="tw:text-xl tw:font-semibold tw:leading-relaxed">{title}</h2>{subtitle&&<p id={descriptionId} className="tw:mt-2 tw:text-sm tw:text-base-content/65">{subtitle}</p>}</div><form method="dialog"><button className="tw:btn tw:btn-circle tw:btn-ghost tw:btn-sm" aria-label="Close">✕</button></form></div>
   <div className="tw:flex tw:flex-col tw:gap-4 tw:p-6">{children}</div>
  </div>
  <form method="dialog" className="tw:modal-backdrop"><button aria-label="Dismiss dialog">close</button></form>
 </dialog>
}
