import { BookOpen, ChevronLeft, ChevronRight, LayoutGrid, Maximize2, Minimize2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { chapterStartIndex } from '../chapters/registry'
import { LanguageSwitcher } from '../components/LanguageSwitcher'
import type { FullscreenControls } from '../hooks/useFullscreen'
import { usePresentation } from '../hooks/usePresentation'
import { getChapterTitle, getSlideTitle, HUD_TEXT } from '../i18n/ui'
import { useLanguage } from '../i18n/useLanguage'
import { SlideOverview } from './SlideOverview'
import { SommairePage } from './SommairePage'

const pad = (n: number) => String(n).padStart(2, '0')

function HudButton({
  label,
  onClick,
  disabled,
  active,
  children,
}: {
  label: string
  onClick?: () => void
  disabled?: boolean
  active?: boolean
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-8 w-8 items-center justify-center rounded-sm border transition-colors disabled:opacity-30 ${
        active
          ? 'border-kernel-primary/70 text-kernel-primary'
          : 'border-kernel-border text-kernel-muted enabled:hover:border-kernel-primary/60 enabled:hover:text-kernel-text'
      }`}
    >
      {children}
    </button>
  )
}

/** Persistent presentation chrome: brand, chapter, Sommaire & Language controls, progress, overview. */
export function PresentationHUD({ fullscreen }: { fullscreen: FullscreenControls }) {
  const {
    chapters,
    currentIndex,
    totalSlides,
    currentChapter,
    currentSlide,
    isFirst,
    isLast,
    isOverviewOpen,
    isSommaireOpen,
    nextSlide,
    prevSlide,
    goToSlide,
    setOverviewOpen,
    setSommaireOpen,
  } = usePresentation()

  const { lang, dir, pick } = useLanguage()

  const progress = totalSlides > 0 ? ((currentIndex + 1) / totalSlides) * 100 : 0
  const chapterLabel = getChapterTitle(currentChapter.id, lang)
  const slideLabel = getSlideTitle(currentSlide.id, currentSlide.title, lang)

  return (
    <div className="pointer-events-none absolute inset-0 z-30 select-none">
      {/* ── Top bar ── */}
      <header className="pointer-events-auto absolute inset-x-0 top-0 flex h-14 items-center justify-between gap-4 px-8">
        <div className="flex min-w-0 items-baseline gap-2">
          <span className="shrink-0 font-display text-[15px] font-semibold tracking-[0.32em] text-kernel-text" dir="ltr">
            KERNEL
          </span>
          <span className="shrink-0 font-mono text-[11px] font-medium tracking-[0.22em] text-kernel-secondary" dir="ltr">
            / ORBIT
          </span>
          <span
            dir={dir}
            className="hidden truncate font-mono text-[10.5px] tracking-[0.12em] text-kernel-muted lg:inline"
          >
            · {pick(HUD_TEXT.tagline)}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <div dir={dir} className="hidden font-mono text-[11px] tracking-[0.16em] text-kernel-muted uppercase md:block">
            <span className="text-kernel-primary">
              {pick(HUD_TEXT.chapterPrefix)} {pad(currentChapter.number)}
            </span>
            <span className="mx-2 text-kernel-border">—</span>
            <span className="text-kernel-text">{chapterLabel}</span>
          </div>

          <span className="hidden h-4 w-px bg-kernel-border md:inline-block" aria-hidden />

          <button
            type="button"
            onClick={() => setSommaireOpen(!isSommaireOpen)}
            aria-pressed={isSommaireOpen}
            title={pick(HUD_TEXT.sommaireTitle)}
            dir={dir}
            className={`flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-[10.5px] font-medium transition-colors ${
              isSommaireOpen
                ? 'border-kernel-secondary bg-kernel-secondary/15 text-kernel-secondary'
                : 'border-kernel-border bg-kernel-surface/90 text-kernel-text hover:border-kernel-secondary/70 hover:text-kernel-secondary'
            }`}
          >
            <BookOpen size={13} className="text-kernel-secondary" />
            <span>{pick(HUD_TEXT.sommaireBtn)}</span>
          </button>

          <LanguageSwitcher compact />
        </div>
      </header>

      {/* ── Bottom bar ── */}
      <footer className="pointer-events-auto absolute inset-x-0 bottom-0 px-8 pb-5">
        {/* Progress line + chapter markers (kept LTR so proportional coordinates match 01..07) */}
        <div dir="ltr" className="relative mb-4 h-6">
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-kernel-border" />
          <div
            className="kernel-accent-line absolute top-1/2 left-0 h-px -translate-y-1/2 transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={totalSlides}
            aria-valuenow={currentIndex + 1}
            aria-label="Presentation progress"
          />
          {chapters.map((chapter) => {
            const start = chapterStartIndex[chapter.id]
            const left = (start / totalSlides) * 100
            const reached = currentIndex >= start
            const isCurrent = chapter.id === currentChapter.id
            const chTitle = getChapterTitle(chapter.id, lang)
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => goToSlide(start)}
                className="group absolute top-0 flex h-6 -translate-x-1/2 flex-col items-center justify-center"
                style={{ left: `${left}%` }}
                aria-label={`${pick(HUD_TEXT.chapterPrefix)} ${chapter.number}: ${chTitle}`}
                title={`${pad(chapter.number)} — ${chTitle}`}
              >
                <span
                  className={`h-2 w-2 rotate-45 border transition-colors ${
                    isCurrent
                      ? 'border-kernel-secondary bg-kernel-secondary'
                      : reached
                        ? 'border-kernel-primary bg-kernel-bg'
                        : 'border-kernel-border bg-kernel-bg group-hover:border-kernel-muted'
                  }`}
                />
                <span
                  className={`absolute top-full mt-0.5 font-mono text-[9px] tracking-widest ${
                    isCurrent ? 'text-kernel-secondary' : 'text-kernel-muted/70 group-hover:text-kernel-text'
                  }`}
                >
                  {pad(chapter.number)}
                </span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-baseline gap-4">
            <span className="shrink-0 font-mono text-sm text-kernel-text tabular-nums" dir="ltr">
              {pad(currentIndex + 1)}
              <span className="text-kernel-muted"> / {pad(totalSlides)}</span>
            </span>
            <span dir={dir} className="truncate text-xs text-kernel-muted">
              {slideLabel}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2" dir="ltr">
            <span className="mr-3 hidden font-mono text-[10px] tracking-[0.2em] text-kernel-muted/70 md:inline">
              ← → SPACE
            </span>
            <HudButton label={pick(HUD_TEXT.prevSlide)} onClick={prevSlide} disabled={isFirst}>
              <ChevronLeft size={16} />
            </HudButton>
            <HudButton label={pick(HUD_TEXT.nextSlide)} onClick={nextSlide} disabled={isLast}>
              <ChevronRight size={16} />
            </HudButton>
            <HudButton
              label={isOverviewOpen ? pick(HUD_TEXT.closeOverview) : pick(HUD_TEXT.openOverview)}
              onClick={() => setOverviewOpen(!isOverviewOpen)}
              active={isOverviewOpen}
            >
              <LayoutGrid size={15} />
            </HudButton>
            <HudButton
              label={
                !fullscreen.isSupported
                  ? pick(HUD_TEXT.fullscreenUnsupported)
                  : fullscreen.isFullscreen
                    ? pick(HUD_TEXT.exitFullscreen)
                    : pick(HUD_TEXT.enterFullscreen)
              }
              onClick={fullscreen.toggleFullscreen}
              disabled={!fullscreen.isSupported}
              active={fullscreen.isFullscreen}
            >
              {fullscreen.isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </HudButton>
          </div>
        </div>
      </footer>

      {isOverviewOpen && <SlideOverview />}
      {isSommaireOpen && <SommairePage />}
    </div>
  )
}
