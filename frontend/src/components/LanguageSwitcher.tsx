import { Globe } from 'lucide-react'
import { LANGUAGES } from '../i18n/types'
import { HUD_TEXT } from '../i18n/ui'
import { useLanguage } from '../i18n/useLanguage'

/** Compact EN | FR | AR language switcher pill adhering to KERNEL/ORBIT tokens. */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, pick } = useLanguage()

  return (
    <div
      role="group"
      aria-label={pick(HUD_TEXT.langSwitcherLabel)}
      dir="ltr"
      className="flex items-center rounded-sm border border-kernel-border bg-kernel-surface/90 p-0.5"
    >
      <span className="flex items-center px-1.5 text-kernel-muted" aria-hidden>
        <Globe size={compact ? 12 : 13} />
      </span>
      {LANGUAGES.map((item) => {
        const active = lang === item.code
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLang(item.code)}
            aria-pressed={active}
            title={item.nativeName}
            className={`rounded-xs px-1.5 py-0.5 font-mono text-[10px] font-medium transition-colors ${
              active
                ? 'bg-kernel-secondary/20 text-kernel-secondary'
                : 'text-kernel-muted hover:text-kernel-text'
            }`}
          >
            {item.short}
          </button>
        )
      })}
    </div>
  )
}
