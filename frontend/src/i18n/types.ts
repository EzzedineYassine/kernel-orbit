export type Language = 'en' | 'fr' | 'ar'

export interface Localized<T = string> {
  readonly en: T
  readonly fr: T
  readonly ar: T
}

export const LANGUAGES: readonly {
  readonly code: Language
  readonly short: string
  readonly nativeName: string
}[] = [
  { code: 'en', short: 'EN', nativeName: 'English' },
  { code: 'fr', short: 'FR', nativeName: 'Français' },
  { code: 'ar', short: 'AR', nativeName: 'العربية' },
]
