import { ArrowLeft, ArrowRight, BookOpen, Cpu, Layers, Play, Sparkles, X } from 'lucide-react'
import { chapterStartIndex } from '../chapters/registry'
import { LanguageSwitcher } from '../components/LanguageSwitcher'
import { useOrbitData } from '../hooks/useOrbitData'
import { usePresentation } from '../hooks/usePresentation'
import { SOMMAIRE_TEXT } from '../i18n/sommaire'
import { getChapterSubtitle, getChapterTitle, getSlideTitle, HUD_TEXT } from '../i18n/ui'
import { useLanguage } from '../i18n/useLanguage'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Full-viewport Sommaire & Project Dossier page:
 * explains the project, exact ML model name, what the model does,
 * verified chronological holdout performance, and an interactive 7-chapter / 30-slide Sommaire.
 */
export function SommairePage() {
  const { chapters, slides, currentIndex, goToSlide, setSommaireOpen } = usePresentation()
  const { metrics } = useOrbitData()
  const { lang, dir, isRtl, pick } = useLanguage()

  const jumpTo = (index: number) => {
    goToSlide(index)
    setSommaireOpen(false)
  }

  const labIndex = slides.findIndex((s) => s.isInteractive)

  // Live metrics from FastAPI when connected; verified chronological holdout fallback when offline.
  const p10 = metrics ? `${(metrics.als.at_10.precision * 100).toFixed(2)}%` : '7.24%'
  const p10Lift = metrics ? `${metrics.lift_vs_popularity_at_10.precision.toFixed(2)}×` : '2.10×'
  const ndcg10 = metrics ? `${(metrics.als.at_10.ndcg * 100).toFixed(2)}%` : '8.70%'
  const ndcg10Lift = metrics ? `${metrics.lift_vs_popularity_at_10.ndcg.toFixed(2)}×` : '2.31×'
  const cov10 = metrics ? `${(metrics.als.at_10.catalog_coverage * 100).toFixed(1)}%` : '35.2%'
  const cov10Lift = metrics ? `${metrics.lift_vs_popularity_at_10.catalog_coverage.toFixed(1)}×` : '15.1×'

  const BackArrow = isRtl ? ArrowRight : ArrowLeft

  return (
    <div
      data-interactive-zone="true"
      dir={dir}
      role="dialog"
      aria-modal="true"
      aria-label={pick(SOMMAIRE_TEXT.pageTitle)}
      className="pointer-events-auto fixed inset-0 z-50 flex flex-col bg-[#08090D]/98 text-[#F5F5F7] backdrop-blur-md"
    >
      {/* Subtle scientific grid backdrop */}
      <div className="scientific-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />

      {/* Top Sticky Navigation Bar */}
      <header className="relative z-10 flex shrink-0 items-center justify-between gap-4 border-b border-[#252834] bg-[#08090D]/90 px-6 py-3.5 md:px-10">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex items-center gap-2 rounded-sm border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-2.5 py-1 text-[#22D3EE]">
            <BookOpen size={14} />
            <span className="font-mono text-[10.5px] font-medium tracking-[0.14em]" dir="ltr">
              KERNEL / ORBIT
            </span>
          </div>
          <span className="hidden truncate font-mono text-[11px] tracking-[0.16em] text-[#858A98] uppercase sm:inline">
            {pick(SOMMAIRE_TEXT.eyebrow)}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setSommaireOpen(false)}
            className="flex items-center gap-2 rounded-sm border border-[#22D3EE]/60 bg-[#22D3EE]/12 px-3 py-1.5 font-mono text-[11px] font-medium text-[#22D3EE] transition-colors hover:bg-[#22D3EE]/22"
          >
            <BackArrow size={13} />
            <span>{pick(SOMMAIRE_TEXT.backBtn)}</span>
          </button>
          <button
            type="button"
            onClick={() => setSommaireOpen(false)}
            aria-label={pick(SOMMAIRE_TEXT.backBtn)}
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#252834] text-[#858A98] transition-colors hover:border-[#A78BFA]/70 hover:text-[#F5F5F7]"
          >
            <X size={15} />
          </button>
        </div>
      </header>

      {/* Scrollable Page Content */}
      <main className="relative z-10 min-h-0 flex-1 overflow-y-auto px-6 py-6 md:px-10">
        <div className="mx-auto grid max-w-[1380px] grid-cols-12 gap-6">
          {/* ── Left Column (5 cols): About Project + Model Name + What It Does ── */}
          <div className="col-span-12 flex flex-col gap-4 lg:col-span-5">
            {/* About the Project */}
            <section className="rounded-sm border border-[#252834] bg-[#11131A]/90 p-5">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#A78BFA] uppercase">
                <Sparkles size={13} />
                <span>{pick(SOMMAIRE_TEXT.aboutSectionTitle)}</span>
              </div>
              <h1 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#F5F5F7]">
                {pick(SOMMAIRE_TEXT.pageTitle)}
              </h1>
              <p className="mt-2.5 font-sans text-[13.5px] leading-relaxed text-[#F5F5F7]/90">
                {pick(SOMMAIRE_TEXT.aboutLead)}
              </p>
              <p className="mt-2 font-sans text-[12.5px] leading-relaxed text-[#858A98]">
                {pick(SOMMAIRE_TEXT.aboutProblem)}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {labIndex >= 0 && (
                  <button
                    type="button"
                    onClick={() => jumpTo(labIndex)}
                    className="flex items-center gap-2 rounded-sm border border-[#22D3EE] bg-[#22D3EE]/15 px-3.5 py-2 font-mono text-[11px] font-medium text-[#22D3EE] transition-colors hover:bg-[#22D3EE]/25"
                  >
                    <Cpu size={13} />
                    <span>{pick(SOMMAIRE_TEXT.launchLabBtn)}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => jumpTo(0)}
                  className="flex items-center gap-2 rounded-sm border border-[#252834] bg-[#08090D] px-3.5 py-2 font-mono text-[11px] text-[#F5F5F7] transition-colors hover:border-[#A78BFA]/70"
                >
                  <Play size={12} />
                  <span>{pick(SOMMAIRE_TEXT.startDeckBtn)}</span>
                </button>
              </div>
            </section>

            {/* Model Identity & What It Does */}
            <section className="rounded-sm border border-[#22D3EE]/45 bg-[#11131A]/90 p-5">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#22D3EE] uppercase">
                <Cpu size={13} />
                <span>{pick(SOMMAIRE_TEXT.modelSectionTitle)}</span>
              </div>

              <div className="mt-3 rounded-sm border border-[#252834] bg-[#08090D] p-3.5">
                <div className="font-mono text-[9.5px] tracking-[0.16em] text-[#858A98] uppercase">
                  {pick(SOMMAIRE_TEXT.modelNameLabel)}
                </div>
                <div className="mt-1 font-display text-[17px] leading-snug font-semibold text-[#22D3EE]">
                  {pick(SOMMAIRE_TEXT.modelNameValue)}
                </div>
                <div className="mt-1 font-mono text-[10px] text-[#A78BFA]" dir="ltr">
                  {pick(SOMMAIRE_TEXT.modelMeta)}
                </div>
              </div>

              <div className="mt-4 font-mono text-[9.5px] tracking-[0.16em] text-[#858A98] uppercase">
                {pick(SOMMAIRE_TEXT.whatItDoesLabel)}
              </div>

              <div className="mt-2.5 flex flex-col gap-2.5">
                {SOMMAIRE_TEXT.modelSteps.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-sm border border-[#252834]/80 bg-[#08090D]/90 px-3.5 py-2.5"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] font-semibold text-[#A78BFA]">{step.num}</span>
                      <h3 className="font-display text-[13.5px] font-semibold text-[#F5F5F7]">
                        {pick(step.title)}
                      </h3>
                    </div>
                    <p className="mt-1 font-sans text-[12px] leading-relaxed text-[#858A98]">
                      {pick(step.desc)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Verified Performance Strip */}
            <section className="rounded-sm border border-[#252834] bg-[#11131A]/90 p-4">
              <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.14em] uppercase">
                <span className="text-[#858A98]">{pick(SOMMAIRE_TEXT.metricsTitle)}</span>
                <span className="rounded-xs border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-1.5 py-0.5 text-[9px] text-[#22D3EE]">
                  {metrics ? pick(SOMMAIRE_TEXT.metricsLiveTag) : pick(SOMMAIRE_TEXT.metricsVerifiedTag)}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {[
                  { label: pick(SOMMAIRE_TEXT.metricLabels.precision), val: p10, lift: p10Lift, color: '#22D3EE' },
                  { label: pick(SOMMAIRE_TEXT.metricLabels.ndcg), val: ndcg10, lift: ndcg10Lift, color: '#A78BFA' },
                  { label: pick(SOMMAIRE_TEXT.metricLabels.coverage), val: cov10, lift: cov10Lift, color: '#22D3EE' },
                ].map((m) => (
                  <div key={m.label} className="rounded-sm border border-[#252834] bg-[#08090D] p-2.5">
                    <div className="truncate font-mono text-[9.5px] text-[#858A98]">{m.label}</div>
                    <div className="mt-1 font-mono text-[18px] font-semibold tabular-nums" style={{ color: m.color }}>
                      {m.val}
                    </div>
                    <div className="font-mono text-[9.5px] text-[#A78BFA]">
                      {m.lift} {pick(SOMMAIRE_TEXT.metricLabels.vsPop)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#252834]/70 pt-3 font-mono text-[9.5px] text-[#858A98]">
                <Layers size={11} className="text-[#A78BFA]" />
                <span>{pick(SOMMAIRE_TEXT.techStackLabel)}:</span>
                <span className="text-[#F5F5F7]" dir="ltr">
                  UCI Online Retail (ID 352) · FastAPI · implicit ALS · SciPy CSR · React 19 · TypeScript · GSAP
                </span>
              </div>
            </section>
          </div>

          {/* ── Right Column (7 cols): Interactive Full Sommaire (7 Chapters, 30 Slides) ── */}
          <div className="col-span-12 flex flex-col gap-3 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#252834] pb-3">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
                  {pick(SOMMAIRE_TEXT.sommaireTitle)}
                </h2>
                <p className="mt-0.5 font-sans text-[12.5px] text-[#858A98]">
                  {pick(SOMMAIRE_TEXT.sommaireSubtitle)}
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#22D3EE] tabular-nums" dir="ltr">
                {pad(currentIndex + 1)} / {pad(slides.length)}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {chapters.map((chapter) => {
                const chapterSlides = slides.filter((s) => s.chapterId === chapter.id)
                const firstIdx = chapterStartIndex[chapter.id]
                const lastIdx = firstIdx + chapterSlides.length - 1
                const isCurrentCh = slides[currentIndex].chapterId === chapter.id
                const isLabChapter = chapter.id === 'ch05'

                return (
                  <section
                    key={chapter.id}
                    className={`rounded-sm border p-4 transition-colors ${
                      isLabChapter
                        ? 'border-[#22D3EE]/55 bg-[#22D3EE]/6'
                        : isCurrentCh
                          ? 'border-[#A78BFA]/60 bg-[#11131A]'
                          : 'border-[#252834] bg-[#11131A]/80'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => jumpTo(firstIdx)}
                      className="flex w-full items-start justify-between gap-3 text-start"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase">
                          <span className={isLabChapter ? 'text-[#22D3EE]' : 'text-[#A78BFA]'}>
                            {pick(HUD_TEXT.chapterPrefix)} {pad(chapter.number)}
                          </span>
                          {isLabChapter && (
                            <span className="rounded-xs border border-[#22D3EE]/50 bg-[#22D3EE]/15 px-1.5 py-0.2 text-[9px] text-[#22D3EE]">
                              {pick(HUD_TEXT.labTag)}
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 font-display text-[16px] font-semibold text-[#F5F5F7] hover:text-[#22D3EE]">
                          {getChapterTitle(chapter.id, lang)}
                        </div>
                        <div className="mt-0.5 font-sans text-[12px] text-[#858A98]">
                          {getChapterSubtitle(chapter.id, lang)}
                        </div>
                      </div>

                      <span className="shrink-0 rounded-xs border border-[#252834] bg-[#08090D] px-2 py-0.5 font-mono text-[10px] text-[#858A98] tabular-nums">
                        {pick(SOMMAIRE_TEXT.slidesWord)}{' '}
                        <span dir="ltr">
                          {pad(firstIdx + 1)}
                          {firstIdx !== lastIdx ? `–${pad(lastIdx + 1)}` : ''}
                        </span>
                      </span>
                    </button>

                    <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {chapterSlides.map((slide) => {
                        const isActive = slide.index === currentIndex
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            onClick={() => jumpTo(slide.index)}
                            className={`flex items-center justify-between gap-2 rounded-xs border px-2.5 py-1.5 text-start transition-colors ${
                              isActive
                                ? 'border-[#22D3EE] bg-[#22D3EE]/14 text-[#F5F5F7]'
                                : 'border-[#252834]/80 bg-[#08090D]/80 text-[#858A98] hover:border-[#A78BFA]/60 hover:text-[#F5F5F7]'
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className={`shrink-0 font-mono text-[10px] tabular-nums ${
                                  isActive ? 'font-semibold text-[#22D3EE]' : 'text-[#A78BFA]'
                                }`}
                              >
                                {pad(slide.index + 1)}
                              </span>
                              <span className="truncate font-sans text-[12px] text-[#F5F5F7]">
                                {getSlideTitle(slide.id, slide.title, lang)}
                              </span>
                            </div>
                            {isActive && (
                              <span className="shrink-0 font-mono text-[8.5px] text-[#22D3EE]">
                                {pick(SOMMAIRE_TEXT.currentBadge)}
                              </span>
                            )}
                          </button>
                        )
                      })}
                    </div>
                  </section>
                )
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
