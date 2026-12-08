import React, { useState } from 'react'
import Icon from '../components/Icon.jsx'

const STUDENTS_VIDEO = [
 { name:'Atik',initials:'AR',mic:true,cam:true,hand:false },
 { name:'Mim',initials:'MA',mic:false,cam:true,hand:true },
 { name:'Sakib',initials:'SH',mic:true,cam:false,hand:false },
 { name:'Nusrat',initials:'NJ',mic:true,cam:true,hand:false },
 { name:'Fahim',initials:'FA',mic:false,cam:false,hand:false },
 { name:'Priya',initials:'PD',mic:true,cam:true,hand:false },
]
export default function LiveClassRoom({onEnd}) {
 const [mic,setMic]=useState(true)
 const [cam,setCam]=useState(true)
 const [share,setShare]=useState(false)
 const [rec,setRec]=useState(false)
 const [panel,setPanel]=useState('chat')
 const [showPanel,setShowPanel]=useState(true)
 const [msgs,setMsgs]=useState([{from:'Mim',text:'Sir wiring diagram ta abar dekhaben?'},{from:'Atik',text:'Bujhe gechi sir, thanks!'}])
 const [input,setInput]=useState('')
 const [main,setMain]=useState('Instructor')
 const [peopleQuery,setPeopleQuery]=useState('')
 const people=STUDENTS_VIDEO.filter(s=>s.name.toLowerCase().includes(peopleQuery.toLowerCase()))
 const controls=[
  {icon:'mic',label:mic?'Mic on':'Mic muted',active:mic,action:()=>setMic(!mic)},
  {icon:'camera',label:cam?'Camera on':'Camera off',active:cam,action:()=>setCam(!cam)},
  {icon:'screen',label:share?'Stop sharing':'Share screen',active:share,action:()=>setShare(!share)},
  {icon:rec?'stop':'record',label:rec?'Stop recording':'Record',active:rec,action:()=>setRec(!rec)},
 ]
 return <div data-theme="karigori-dark" className="tw:flex tw:min-h-dvh tw:flex-col tw:bg-base-100 tw:text-base-content">
  <header className="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-4 tw:border-b tw:border-base-300 tw:px-5 tw:py-4">
   <div><div className="tw:mb-2 tw:flex tw:items-center tw:gap-2"><span className="tw:badge tw:badge-outline tw:badge-sm">Demo classroom</span><span className="tw:text-xs tw:text-base-content/60">Live class preview</span></div><h1 className="tw:text-lg tw:font-semibold">Basic Electrical Wiring</h1></div>
   <button className="tw:btn tw:btn-error tw:btn-sm" onClick={onEnd}>End class</button>
  </header>
  <div className={'tw:grid tw:flex-1 tw:gap-4 tw:p-4 '+(showPanel?'tw:lg:grid-cols-[minmax(0,1fr)_340px]':'tw:grid-cols-1')}>
   <div className="tw:flex tw:min-w-0 tw:flex-col tw:gap-4">
    <div className="tw:card tw:card-border tw:relative tw:grid tw:min-h-96 tw:flex-1 tw:place-items-center tw:bg-base-200 tw:p-6 tw:text-center">
     {rec&&<span className="tw:badge tw:badge-error tw:absolute tw:right-4 tw:top-4">Recording</span>}
     {share?<div className="tw:w-full"><span className="tw:badge tw:mb-4">Screen share demo</span><h2 className="tw:text-2xl tw:font-semibold">Wiring safety diagram</h2><p className="tw:mt-3 tw:text-sm tw:text-base-content/70">Phase · Neutral · Earthing</p><div className="tw:mt-6 tw:flex tw:flex-wrap tw:items-center tw:justify-center tw:gap-4 tw:rounded-xl tw:border tw:border-dashed tw:border-base-300 tw:bg-base-100 tw:p-6">{['Main supply','Switch','Lamp'].map(t=><span className="tw:badge tw:badge-lg" key={t}>{t}</span>)}</div></div>:<div><div className="tw:avatar tw:avatar-placeholder"><div className="tw:w-24 tw:rounded-full tw:bg-secondary tw:text-secondary-content"><span className="tw:text-3xl tw:font-semibold">{main==='Instructor'?'RU':STUDENTS_VIDEO.find(s=>s.name===main)?.initials}</span></div></div><h2 className="tw:mt-5 tw:text-2xl tw:font-semibold">{main==='Instructor'?'Rahim Uddin (You)':main}</h2><p className="tw:mt-2 tw:text-sm tw:text-base-content/65">{cam?'Camera on':'Camera off'} · {mic?'Microphone on':'Microphone muted'}</p></div>}
    </div>
    <div className="tw:grid tw:grid-cols-2 tw:gap-3 tw:md:grid-cols-3">{STUDENTS_VIDEO.map(s=><button className="tw:card tw:card-border tw:items-center tw:gap-3 tw:bg-base-200 tw:p-4 tw:hover:bg-base-300/70" key={s.name} onClick={()=>setMain(s.name)} aria-label={'Focus '+s.name}><div className="tw:avatar tw:avatar-placeholder"><div className="tw:w-10 tw:rounded-full tw:bg-base-300"><span className="tw:text-xs">{s.initials}</span></div></div><span className="tw:flex tw:items-center tw:gap-2 tw:text-xs">{s.name}<Icon name={s.mic?'mic':'camera'} size={12}/>{s.hand&&<span aria-label="Hand raised">✋</span>}</span></button>)}</div>
   </div>
   {showPanel&&<aside className="tw:card tw:card-border tw:min-w-0 tw:bg-base-200">
    <div className="tw:card-body tw:gap-5 tw:p-4"><div role="tablist" aria-label="Classroom panels" className="tw:tabs tw:tabs-box tw:tabs-sm">{['chat','participants','whiteboard'].map(t=><input key={t} type="radio" name="classroom-panel" className="tw:tab tw:capitalize" aria-label={t} checked={panel===t} onChange={()=>setPanel(t)}/>)}</div>
     {panel==='chat'&&<><div role="log" aria-label="Class chat" aria-live="polite" className="tw:flex tw:min-h-48 tw:flex-1 tw:flex-col tw:gap-3">{msgs.map((m,i)=><div className={'tw:chat '+(m.from==='You'?'tw:chat-end':'tw:chat-start')} key={i}><div className="tw:chat-header tw:mb-1 tw:text-base-content/60">{m.from}</div><div className="tw:chat-bubble tw:bg-base-100 tw:text-sm tw:text-base-content">{m.text}</div></div>)}</div><form className="tw:mt-auto tw:w-full" onSubmit={e=>{e.preventDefault();if(!input.trim())return;setMsgs(prev=>[...prev,{from:'You',text:input.trim()}]);setInput('')}}><label htmlFor="class-message" className="tw:sr-only">Message the class</label><div className="tw:join tw:w-full"><input id="class-message" className="tw:input tw:join-item tw:min-w-0 tw:flex-1 tw:text-sm" value={input} onChange={e=>setInput(e.target.value)} placeholder="Write a message…"/><button className="tw:btn tw:join-item tw:btn-square" type="submit" aria-label="Send message"><Icon name="send" size={18}/></button></div></form></>}
     {panel==='participants'&&<div><label htmlFor="people-search" className="tw:mb-2 tw:block tw:text-sm">Find a participant</label><input id="people-search" className="tw:input tw:input-sm tw:mb-4 tw:w-full" value={peopleQuery} onChange={e=>setPeopleQuery(e.target.value)} placeholder="Search by name"/><div className="tw:space-y-3">{people.map(s=><div key={s.name} className="tw:flex tw:items-center tw:justify-between tw:rounded-xl tw:border tw:border-base-300 tw:p-3"><span className="tw:text-sm">{s.name}</span><Icon name={s.mic?'mic':'camera'} size={15}/></div>)}</div>{!people.length&&<p className="tw:text-sm tw:text-base-content/60">No matching participant.</p>}</div>}
     {panel==='whiteboard'&&<div className="tw:rounded-xl tw:border tw:border-dashed tw:border-base-300 tw:bg-base-100 tw:p-5"><Icon name="bolt" size={28}/><h2 className="tw:mt-4 tw:text-lg tw:font-semibold">Wiring notes</h2><ul className="tw:mt-4 tw:space-y-3 tw:text-sm tw:text-base-content/70"><li>Check the power supply.</li><li>Identify phase and neutral.</li><li>Connect the earth safely.</li></ul></div>}
    </div>
   </aside>}
  </div>
  <footer className="tw:flex tw:flex-wrap tw:justify-center tw:gap-2 tw:border-t tw:border-base-300 tw:p-4">{controls.map(c=><button key={c.icon} className={'tw:btn tw:btn-sm '+(c.active?'tw:bg-secondary tw:text-secondary-content':'')} aria-pressed={c.active} onClick={c.action}><Icon name={c.icon} size={17}/>{c.label}</button>)}<button className="tw:btn tw:btn-sm" onClick={()=>setShowPanel(!showPanel)} aria-pressed={showPanel}><Icon name="book" size={17}/>Chat panel</button><button className="tw:btn tw:btn-sm" onClick={()=>{setShowPanel(true);setPanel('participants')}}><Icon name="users" size={17}/>Participants</button><button className="tw:btn tw:btn-error tw:btn-sm" onClick={onEnd}>Leave class</button></footer>
 </div>
}
