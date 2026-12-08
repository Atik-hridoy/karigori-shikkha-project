import React from 'react'
const paths = {
 mic: <><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/></>,
 camera: <><rect x="2" y="5" width="13" height="14" rx="2"/><path d="m15 10 7-4v12l-7-4"/></>,
 screen: <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 22h8m-4-5v5m-3-13 3-3 3 3m-3-3v7"/></>,
 record: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></>,
 stop: <rect x="5" y="5" width="14" height="14" rx="2"/>,
 send: <><path d="m22 2-7 20-4-9L2 9zM22 2 11 13"/></>,
 search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
 bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7z"/>,
 scissors: <><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.5 7.5 12 12m-12-3 12-12"/></>,
 phone: <><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 5h4m-3 14h2"/></>,
 code: <><rect x="2" y="3" width="20" height="15" rx="2"/><path d="m9 7-3 3 3 3m6-6 3 3-3 3M8 22h8m-4-4v4"/></>,
 wrench: <path d="M14 6a5 5 0 0 0-6 6l-5 5a3 3 0 0 0 4 4l5-5a5 5 0 0 0 6-6l-3 3-4-4 3-3Z"/>,
 palette: <><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4 2 2 0 0 1 1-4h2a4 4 0 0 0 4-4c0-4-5-6-9-6Z"/><path d="M7 9h.01M11 6h.01M16 7h.01M6 14h.01"/></>,
 chart: <path d="M4 3v17h17M8 16v-5m5 5V7m5 9V4"/>,
 check: <path d="m5 12 4 4L19 6"/>,
 shield: <><path d="m12 2 8 3v6c0 5-8 11-8 11S4 16 4 11V5z"/><path d="m8 11 3 3 5-5"/></>,
 star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z"/>,
 play: <path d="m9 5 11 7-11 7Z"/>,
 book: <path d="M12 5c-4-3-9-2-9-2v16s5-1 9 2c4-3 9-2 9-2V3s-5-1-9 2Zm0 0v16"/>,
 users: <><circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-17a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 5v2"/></>,
 heart: <path d="M20 5a5 5 0 0 0-8 1 5 5 0 0 0-8-1c-4 5 8 14 8 14s12-9 8-14Z"/>,
 clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
}
export default function Icon({name,size=20,className=''}) {
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={'icon '+className} aria-hidden="true">{paths[name] || paths.book}</svg>
}
