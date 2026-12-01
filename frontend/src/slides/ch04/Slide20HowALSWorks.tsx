import { motion, useReducedMotion } from 'framer-motion'
import { ChapterHeader } from '../../components/ChapterHeader'
import { useLanguage } from '../../i18n/useLanguage'
import { SlideLayout } from '../../presentation/SlideLayout'

/** Slide 20 — How Alternating Least Squares (ALS) Works */
export function Slide20HowALSWorks() {
  const reduced = useReducedMotion()
  const { tr } = useLanguage()

  const steps = [
    {
      num: '01',
      title: tr('Initialize Factors', 'Initialiser U & V', 'تهيئة العوامل'),
      desc: tr(
        'Seed customer matrix U and product matrix V with small random vectors.',
        'Initialiser les matrices clients U et produits V avec de petits vecteurs aléatoires.',
        'تهيئة مصفوفتي العملاء U والمنتجات V بمتجهات عشوائية صغيرة.',
      ),
      accent: '#858A98',
    },
    {
      num: '02',
      title: tr('Fix V → Solve U', 'Fixer V → Résoudre U', 'تثبيت V ← حل U'),
      desc: tr(
        'Hold product factors fixed; solve closed-form ridge regression for every customer uᵤ.',
        'Bloquer les facteurs produits ; résoudre une régression Ridge analytique pour chaque client uᵤ.',
        'تثبيت عوامل المنتجات وحل انحدار Ridge مغلق الصيغة لكل عميل uᵤ.',
      ),
      accent: '#22D3EE',
    },
    {
      num: '03',
      title: tr('Fix U → Solve V', 'Fixer U → Résoudre V', 'تثبيت U ← حل V'),
      desc: tr(
        'Hold customer factors fixed; solve closed-form ridge regression for every product vᵢ.',
        'Bloquer les facteurs clients ; résoudre une régression Ridge analytique pour chaque produit vᵢ.',
        'تثبيت عوامل العملاء وحل انحدار Ridge مغلق الصيغة لكل منتج vᵢ.',
      ),
      accent: '#A78BFA',
    },
    {
      num: '04',
      title: tr('Alternate & Converge', 'Alterner & Converger', 'التناوب والتقارب'),
      desc: tr(
        'Repeat steps 02–03 for N iterations (default 20) as weighted loss drops smoothly.',
        'Répéter les étapes 02–03 sur N itérations (20 par défaut) jusqu’à convergence de la perte.',
        'تكرار الخطوتين 02–03 لـ N دورة (افتراضيًا 20) حتى تنخفض الخسارة بسلاسة.',
      ),
      accent: '#22D3EE',
    },
    {
      num: '05',
      title: tr('Score & Rank', 'Scorer & Classer', 'التقييم والترتيب'),
      desc: tr(
        'Compute personalized scores r̂ᵤᵢ = uᵤᵀ vᵢ across unseen catalog items.',
        'Calculer les scores personnalisés r̂ᵤᵢ = uᵤᵀ vᵢ sur les produits non achetés.',
        'حساب الدرجات المخصّصة r̂ᵤᵢ = uᵤᵀ vᵢ عبر المنتجات غير المشتراة.',
      ),
      accent: '#F5F5F7',
    },
  ]

  return (
    <SlideLayout>
      <div className="col-span-12 flex h-full min-h-0 flex-col gap-[1.8cqh]">
        <ChapterHeader
          eyebrow={tr('CHAPTER 04 · OPTIMIZATION MECHANICS', 'CHAPITRE 04 · MÉCANIQUE D’OPTIMISATION', 'الفصل 04 · آلية التحسين')}
          title={
            <>
              {tr('How ', 'Comment fonctionnent les ', 'كيف تعمل خوارزمية ')}
              <span className="text-[#A78BFA]">{tr('Alternating Least Squares', 'Moindres Carrés Alternés (ALS)', 'المربعات الصغرى المتناوبة (ALS)')}</span>
              {tr(' Works', '', '')}
            </>
          }
          subtitle={tr(
            'Optimizing U and V simultaneously is non-convex — holding one matrix fixed turns each half-step into an exact convex least-squares solve.',
            'Optimiser U et V ensemble est non convexe — fixer une matrice transforme chaque demi-étape en une résolution convexe exacte.',
            'تحسين U وV معًا مسألة غير محدّبة — تثبيت إحدى المصفوفتين يحوّل كل نصف خطوة إلى حل محدّب دقيق.',
          )}
          compact
        />

        <div className="grid min-h-0 flex-1 grid-cols-5 gap-[1.2cqw]">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08 + idx * 0.07 }}
              className="flex min-h-0 flex-col overflow-hidden rounded-sm border border-[#252834] bg-[#11131A]/90 p-[clamp(10px,1.05cqw,16px)]"
            >
              <div className="flex shrink-0 items-center justify-between">
                <span
                  className="font-mono text-[clamp(16px,1.5cqw,22px)] font-semibold"
                  style={{ color: step.accent }}
                >
                  {step.num}
                </span>
                {idx < steps.length - 1 && (
                  <span className="font-mono text-xs text-[#858A98]/60" dir="ltr">→</span>
                )}
              </div>

              <div dir="ltr" className="my-[1.4cqh] flex min-h-0 flex-1 items-center justify-center rounded-sm border border-[#252834]/70 bg-[#08090D] p-1">
                <svg viewBox="0 0 120 74" className="h-full max-h-[11cqh] w-full" preserveAspectRatio="xMidYMid meet">
                  {idx === 0 && (
                    <g>
                      <rect x="18" y="14" width="32" height="46" rx="2" fill="#22D3EE" fillOpacity="0.12" stroke="#858A98" strokeDasharray="3 2" />
                      <text x="34" y="41" textAnchor="middle" fill="#F5F5F7" fontSize="11" fontFamily="JetBrains Mono">U₀</text>
                      <rect x="66" y="24" width="38" height="26" rx="2" fill="#A78BFA" fillOpacity="0.12" stroke="#858A98" strokeDasharray="3 2" />
                      <text x="85" y="41" textAnchor="middle" fill="#F5F5F7" fontSize="11" fontFamily="JetBrains Mono">V₀ᵀ</text>
                    </g>
                  )}
                  {idx === 1 && (
                    <g>
                      <rect x="18" y="14" width="32" height="46" rx="2" fill="#22D3EE" fillOpacity="0.28" stroke="#22D3EE" strokeWidth="1.6" />
                      <text x="34" y="41" textAnchor="middle" fill="#22D3EE" fontSize="11" fontFamily="JetBrains Mono">SOLVE</text>
                      <rect x="68" y="24" width="34" height="26" rx="2" fill="#11131A" stroke="#252834" />
                      <text x="85" y="41" textAnchor="middle" fill="#858A98" fontSize="9.5" fontFamily="JetBrains Mono">V fixed</text>
                    </g>
                  )}
                  {idx === 2 && (
                    <g>
                      <rect x="18" y="14" width="32" height="46" rx="2" fill="#11131A" stroke="#252834" />
                      <text x="34" y="41" textAnchor="middle" fill="#858A98" fontSize="9" fontFamily="JetBrains Mono">U fixed</text>
                      <rect x="64" y="24" width="42" height="26" rx="2" fill="#A78BFA" fillOpacity="0.28" stroke="#A78BFA" strokeWidth="1.6" />
                      <text x="85" y="41" textAnchor="middle" fill="#A78BFA" fontSize="11" fontFamily="JetBrains Mono">SOLVE</text>
                    </g>
                  )}
                  {idx === 3 && (
                    <g>
                      <path d="M 16 54 Q 44 22, 104 18" fill="none" stroke="#22D3EE" strokeWidth="2" />
                      <circle cx="104" cy="18" r="3.5" fill="#22D3EE" />
                      <text x="60" y="65" textAnchor="middle" fill="#858A98" fontSize="8.5" fontFamily="JetBrains Mono">
                        {tr('loss converges', 'perte converge', 'تتقارب الخسارة')}
                      </text>
                    </g>
                  )}
                  {idx === 4 && (
                    <g>
                      <rect x="14" y="16" width="92" height="42" rx="3" fill="#22D3EE" fillOpacity="0.14" stroke="#22D3EE" strokeWidth="1.4" />
                      <text x="60" y="34" textAnchor="middle" fill="#22D3EE" fontSize="10" fontFamily="JetBrains Mono">
                        uᵤ · vᵢ → Top-N
                      </text>
                      <text x="60" y="48" textAnchor="middle" fill="#F5F5F7" fontSize="9" fontFamily="JetBrains Mono">
                        {tr('Ranked Gift List', 'Liste classée', 'قائمة مرتّبة')}
                      </text>
                    </g>
                  )}
                </svg>
              </div>

              <div className="shrink-0">
                <h2 className="font-display text-[clamp(13px,1.1cqw,16px)] font-semibold text-[#F5F5F7]">
                  {step.title}
                </h2>
                <p className="mt-1 font-sans text-[clamp(10px,0.82cqw,12px)] leading-snug text-[#858A98]">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex shrink-0 items-center justify-between gap-4 rounded-sm border border-[#252834] bg-[#11131A]/85 px-4 py-2 font-mono text-[clamp(9.5px,0.78cqw,11px)] text-[#858A98]">
          <span>
            <span className="text-[#22D3EE]">{tr('PARALLELIZABLE BY DESIGN:', 'PARALLÉLISABLE PAR NATURE :', 'قابلة للتوازي بطبيعتها:')}</span>{' '}
            {tr(
              'Every customer solve in Step 02 is independent (same for products in Step 03) — why implicit trains 3,751 × 3,049 in <0.3s.',
              'Chaque résolution client (étape 02) est indépendante (idem pour les produits) — d’où l’entraînement en <0,3 s.',
              'حل كل عميل في الخطوة 02 مستقل تمامًا (وكذلك المنتجات في 03) — لذلك يتدرّب النموذج في أقل من 0.3 ثانية.',
            )}
          </span>
          <span className="shrink-0 text-[#A78BFA]">{tr('CLOSED-FORM SOLVES', 'RÉSOLUTIONS ANALYTIQUES', 'حلول مغلقة الصيغة')}</span>
        </div>
      </div>
    </SlideLayout>
  )
}
