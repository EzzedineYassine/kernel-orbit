import { motion, useReducedMotion } from 'framer-motion'
import { ChapterHeader } from '../../components/ChapterHeader'
import { DiagramFrame } from '../../components/DiagramFrame'
import { MetricCard } from '../../components/MetricCard'
import { SplitLayout } from '../../components/SplitLayout'
import { useOrbitData } from '../../hooks/useOrbitData'
import { useLanguage } from '../../i18n/useLanguage'
import { SlideLayout } from '../../presentation/SlideLayout'

/** Slide 25 — Catalog Coverage & Popularity Bias (Live ALS vs. Popularity) */
export function Slide25ConfusionMatrix() {
  const reduced = useReducedMotion()
  const { metrics, loading } = useOrbitData()
  const { tr } = useLanguage()
  const als = metrics?.als.at_10
  const pop = metrics?.popularity_baseline.at_10
  const catalogSize = metrics?.catalog_size ?? null
  const slotLabel = loading
    ? tr('Loading live metrics…', 'Chargement…', 'جارٍ التحميل…')
    : tr('Start ORBIT backend (:8000)', 'Démarrer ORBIT (:8000)', 'شغّل خادم ORBIT (:8000)')

  const alsCovPct = als ? als.catalog_coverage * 100 : 0
  const popCovPct = pop ? pop.catalog_coverage * 100 : 0

  return (
    <SlideLayout>
      <SplitLayout
        ratio="5/7"
        left={
          <div className="flex flex-col gap-[2cqh]">
            <ChapterHeader
              eyebrow={tr('CHAPTER 06 · DISCOVERY VS. ECHO CHAMBER', 'CHAPITRE 06 · DÉCOUVERTE VS. BULLE', 'الفصل 06 · الاكتشاف مقابل التكرار')}
              title={
                <>
                  {tr('Catalog Coverage & ', 'Couverture catalogue & ', 'تغطية الكتالوج و')}
                  <span className="text-[#A78BFA]">{tr('Popularity Bias', 'Biais de popularité', 'انحياز الشعبية')}</span>
                </>
              }
              subtitle={tr(
                'A popularity baseline repeats the same handful of bestsellers to everyone. True personalization explores the long tail.',
                'La référence de popularité répète les mêmes best-sellers à tous. La personnalisation explore la longue traîne.',
                'يكرّر معيار الشعبية نفس المنتجات الأكثر مبيعًا للجميع؛ أما التخصيص الحقيقي فيستكشف الذيل الطويل للكتالوج.',
              )}
              compact
            />

            <div className="grid grid-cols-1 gap-2">
              <MetricCard
                label={tr('ALS Catalog Coverage@10', 'Couverture catalogue ALS@10', 'تغطية الكتالوج ALS@10')}
                value={als ? `${alsCovPct.toFixed(1)}%` : null}
                note={
                  als && catalogSize
                    ? tr(
                        `${als.recommended_unique_items.toLocaleString()} of ${catalogSize.toLocaleString()} SKUs surfaced`,
                        `${als.recommended_unique_items.toLocaleString()} sur ${catalogSize.toLocaleString()} produits exposés`,
                        `عرض ${als.recommended_unique_items.toLocaleString()} من أصل ${catalogSize.toLocaleString()} منتجًا`,
                      )
                    : undefined
                }
                accent="secondary"
                slotLabel={slotLabel}
                compact
              />
              <MetricCard
                label={tr('Popularity Baseline Coverage@10', 'Couverture Popularité@10', 'تغطية معيار الشعبية@10')}
                value={pop ? `${popCovPct.toFixed(1)}%` : null}
                note={
                  pop && catalogSize
                    ? tr(
                        `Only ${pop.recommended_unique_items.toLocaleString()} bestsellers recommended`,
                        `Seulement ${pop.recommended_unique_items.toLocaleString()} best-sellers recommandés`,
                        `${pop.recommended_unique_items.toLocaleString()} منتجًا رائجًا فقط`,
                      )
                    : undefined
                }
                accent="neutral"
                slotLabel={slotLabel}
                compact
              />
              <MetricCard
                label={tr('Avg Recommended Popularity Rank', 'Rang moyen de popularité recommandé', 'متوسط رتبة الشعبية الموصى بها')}
                value={als ? `#${als.avg_recommended_popularity_rank.toFixed(0)}` : null}
                note={
                  pop
                    ? tr(
                        `vs. #${pop.avg_recommended_popularity_rank.toFixed(1)} for Popularity (higher = deeper long-tail)`,
                        `vs. #${pop.avg_recommended_popularity_rank.toFixed(1)} pour Popularité (plus élevé = longue traîne)`,
                        `مقابل #${pop.avg_recommended_popularity_rank.toFixed(1)} للشعبية (الأعلى = تنوّع أعمق)`,
                      )
                    : undefined
                }
                accent="primary"
                slotLabel={slotLabel}
                compact
              />
            </div>
          </div>
        }
        right={
          <DiagramFrame
            figure="FIG 06.B"
            title={tr('CATALOG REACH & LONG-TAIL DISCOVERY', 'PORTÉE CATALOGUE & LONGUE TRAÎNE', 'مدى الكتالوج واكتشاف الذيل الطويل')}
            meta={metrics ? `${metrics.lift_vs_popularity_at_10.catalog_coverage.toFixed(1)}×` : 'LIVE'}
            caption={tr(
              'Higher catalog coverage means shoppers discover relevant specialty gifts across the store instead of identical bestsellers.',
              'Une meilleure couverture signifie que chaque client découvre des articles spécialisés pertinents au lieu des mêmes best-sellers.',
              'التغطية الأعلى تعني اكتشاف منتجات متنوعة ملائمة لكل عميل بدل تكرار الأكثر مبيعًا.',
            )}
            className="h-full"
            bodyClassName="flex-col items-stretch justify-center gap-5 px-3"
          >
            <div className="flex flex-col gap-3">
              <div>
                <div className="mb-1.5 flex items-center justify-between font-mono text-[clamp(9.5px,0.8cqw,11.5px)]">
                  <span className="text-[#22D3EE]">{tr('IMPLICIT ALS (PERSONALIZED)', 'ALS IMPLICITE (PERSONNALISÉ)', 'ALS الضمني (مخصّص)')}</span>
                  <span className="text-[#F5F5F7] tabular-nums">
                    {als ? `${alsCovPct.toFixed(2)}% · ${als.recommended_unique_items.toLocaleString()} SKUs` : '— —'}
                  </span>
                </div>
                <div className="h-9 w-full overflow-hidden rounded-sm border border-[#252834] bg-[#08090D]">
                  <motion.div
                    initial={reduced ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6 }}
                    style={{
                      width: `${Math.min(100, Math.max(als ? 4 : 0, alsCovPct * 2))}%`,
                      transformOrigin: 'left center',
                    }}
                    className="h-full border-r-2 border-[#22D3EE] bg-[#22D3EE]/25"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between font-mono text-[clamp(9.5px,0.8cqw,11.5px)]">
                  <span className="text-[#858A98]">{tr('POPULARITY BASELINE (NON-PERSONALIZED)', 'RÉFÉRENCE POPULARITÉ (NON PERSONNALISÉE)', 'معيار الشعبية (غير مخصّص)')}</span>
                  <span className="text-[#858A98] tabular-nums">
                    {pop ? `${popCovPct.toFixed(2)}% · ${pop.recommended_unique_items.toLocaleString()} SKUs` : '— —'}
                  </span>
                </div>
                <div className="h-9 w-full overflow-hidden rounded-sm border border-[#252834] bg-[#08090D]">
                  <motion.div
                    initial={reduced ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    style={{
                      width: `${Math.min(100, Math.max(pop ? 2 : 0, popCovPct * 2))}%`,
                      transformOrigin: 'left center',
                    }}
                    className="h-full border-r-2 border-[#858A98] bg-[#858A98]/25"
                  />
                </div>
              </div>
            </div>

            <svg viewBox="0 0 460 120" className="w-full" preserveAspectRatio="xMidYMid meet">
              <line x1="24" y1="96" x2="436" y2="96" stroke="#252834" />
              <path
                d="M 28 22 C 62 24, 92 66, 152 78 C 232 90, 326 92, 432 94"
                fill="none"
                stroke="#858A98"
                strokeWidth="1.5"
              />
              <rect x="28" y="16" width="44" height="80" fill="#858A98" fillOpacity="0.14" stroke="#858A98" strokeDasharray="3 3" />
              <text x="50" y="12" textAnchor="middle" fill="#858A98" fontSize="8.5" fontFamily="JetBrains Mono">
                POP
              </text>
              <rect x="28" y="16" width="218" height="80" fill="#22D3EE" fillOpacity="0.08" stroke="#22D3EE" strokeDasharray="4 3" />
              <text x="158" y="42" textAnchor="middle" fill="#22D3EE" fontSize="9.5" fontFamily="JetBrains Mono">
                {tr('ALS PERSONALIZED LONG-TAIL REACH', 'PORTÉE LONGUE TRAÎNE ALS', 'نطاق الذيل الطويل لـ ALS')}
              </text>
              <text x="230" y="112" textAnchor="middle" fill="#858A98" fontSize="9" fontFamily="JetBrains Mono">
                {tr('CATALOG PRODUCTS ORDERED BY POPULARITY (HEAD → TAIL)', 'PRODUITS TRIÉS PAR POPULARITÉ (TÊTE → LONGUE TRAÎNE)', 'المنتجات مرتبة حسب الشعبية (الأشهر → الذيل الطويل)')}
              </text>
            </svg>
          </DiagramFrame>
        }
      />
    </SlideLayout>
  )
}
