import React, { createContext, useContext, useState } from 'react'

const LanguageContext = createContext({
  lang: 'bn',
  setLang: () => {},
  toggleLang: () => {},
  t: (bn, en) => bn,
})

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      return localStorage.getItem('karigori_lang') || 'bn'
    } catch {
      return 'bn'
    }
  })

  const setLang = (next) => {
    setLangState(next)
    try {
      localStorage.setItem('karigori_lang', next)
    } catch {}
  }

  const toggleLang = () => setLang(lang === 'bn' ? 'en' : 'bn')
  const t = (bn, en) => (lang === 'bn' ? bn : en)

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
