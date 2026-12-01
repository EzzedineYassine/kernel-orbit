import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { LanguageContext } from './languageContext'
import type { LanguageContextValue } from './languageContext'
import type { Language, Localized } from './types'

const STORAGE_KEY = 'kernel-orbit-lang'
const ORDER: readonly Language[] = ['en', 'fr', 'ar']

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'fr' || saved === 'ar') return saved
  } catch {
    // ignore storage failures in private browsing modes
  }
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(readInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dataset.lang = lang
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignore storage errors
    }
  }, [lang])

  const setLang = useCallback((next: Language) => {
    setLangState(next)
  }, [])

  const cycleLang = useCallback(() => {
    setLangState((prev) => ORDER[(ORDER.indexOf(prev) + 1) % ORDER.length])
  }, [])

  const value = useMemo<LanguageContextValue>(() => {
    const isRtl = lang === 'ar'
    return {
      lang,
      dir: isRtl ? 'rtl' : 'ltr',
      isRtl,
      setLang,
      cycleLang,
      pick: <T,>(entry: Localized<T>) => entry[lang],
      tr: (en: string, fr: string, ar: string) => (lang === 'fr' ? fr : lang === 'ar' ? ar : en),
    }
  }, [lang, setLang, cycleLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
