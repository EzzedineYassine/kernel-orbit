import { createContext } from 'react'
import type { Language, Localized } from './types'

export interface LanguageContextValue {
  lang: Language
  dir: 'ltr' | 'rtl'
  isRtl: boolean
  setLang: (lang: Language) => void
  cycleLang: () => void
  pick: <T>(entry: Localized<T>) => T
  tr: (en: string, fr: string, ar: string) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
