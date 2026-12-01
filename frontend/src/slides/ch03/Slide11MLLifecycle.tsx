import { motion, useReducedMotion } from 'framer-motion'
import { ChapterHeader } from '../../components/ChapterHeader'
import { DiagramFrame } from '../../components/DiagramFrame'
import { useLanguage } from '../../i18n/useLanguage'
import { SlideLayout } from '../../presentation/SlideLayout'

/** Slide 11 — The Recommendation ML Lifecycle */
export function Slide11MLLifecycle() {
  const reduced = useReducedMotion()
  const { tr } = useLanguage()

  const stages = [
    {
      num: '01',
      name: tr('Ingest', 'Collecter', 'الاستيعاب'),
      detail: tr('541,909 UCI retail invoice lines', '541 909 lignes de factures UCI', '541,909 سطر فاتورة من UCI'),
      accent: '#858A98',
    },
    {
      num: '02',
      name: tr('Clean', 'Nettoyer', 'التنظيف'),
      detail: tr('Drop returns, nulls & service fees', 'Supprimer retours, nulls et frais', 'حذف المرتجعات والقيم المفقودة'),
      accent: '#A78BFA',
    },
    {
      num: '03',
      name: tr('Time Split', 'Découper', 'التقسيم'),
      detail: tr('Chronological 80 / 20 cutoff', 'Coupure chronologique 80 / 20', 'تقسيم زمني 80 / 20'),
      accent: '#22D3EE',
    },
    {
      num: '04',
      name: tr('Factorize', 'Factoriser', 'التحليل'),
      detail: tr('Build sparse CSR & fit ALS', 'Matrice CSR creuse & fit ALS', 'بناء مصفوفة CSR وتدريب ALS'),
      accent: '#A78BFA',
    },
    {
      num: '05',
      name: tr('Evaluate', 'Évaluer', 'التقييم'),
      detail: tr('Rank unseen future buys vs Pop', 'Classer les achats futurs vs Pop', 'قياس الترتيب مقارنةً بالشعبية'),
      accent: '#22D3EE',
    },
    {
      num: '06',
      name: tr('Serve', 'Servir', 'التقديم'),
      detail: tr('Top-N recommendations in RAM', 'Recommandations Top-N en RAM', 'توصيات Top-N فورية في الذاكرة'),
      accent: '#F5F5F7',
    },
  ]

  return (
    <SlideLayout>
      <div className="col-span-12 flex h-full min-h-0 flex-col gap-[2.2cqh]">
        <ChapterHeader
          eyebrow={tr('CHAPTER 03 · HOW LEARNING HAPPENS', 'CHAPITRE 03 · COMMENT L’APPRENTISSAGE OPÈRE', 'الفصل 03 · كيف يحدث التعلّم')}
          title={
            <>
              {tr('The Recommendation ', 'Le cycle de vie ', 'دورة حياة نظام ')}
              <span className="text-[#A78BFA]">{tr('Lifecycle', 'de la recommandation', 'التوصية')}</span>
            </>
          }
          subtitle={tr(
            'From messy historical invoices to live personalized rankings — strict chronological order prevents future leakage.',
            'Des factures brutes aux classements personnalisés en direct — l’ordre chronologique strict évite toute fuite du futur.',
            'من الفواتير الخام إلى التوصيات المخصّصة المباشرة — الترتيب الزمني الصارم يمنع تسرب بيانات المستقبل.',
          )}
          compact
        />

        <DiagramFrame
          figure="FIG 03.A"
          title={tr('SIX-STAGE RECOMMENDATION PIPELINE', 'PIPELINE DE RECOMMANDATION EN 6 ÉTAPES', 'خط أنابيب التوصية من 6 مراحل')}
          meta="LOGS → SPARSE R → U · Vᵀ"
          caption={tr(
            'Thresholds, product catalogs, and ALS latent factors are built strictly on earlier training transactions alone.',
            'Les seuils, catalogues produits et facteurs latents ALS sont construits uniquement sur les transactions d’entraînement antérieures.',
            'تُبنى العتبات وكتالوج المنتجات وعوامل ALS الكامنة حصريًا من معاملات التدريب السابقة.',
          )}
          className="min-h-0 flex-1"
          bodyClassName="flex-col justify-center"
        >
          <div className="flex w-full flex-col gap-[2.8cqh] px-2">
            <svg viewBox="0 0 1040 165" className="w-full" preserveAspectRatio="xMidYMid meet">
              <motion.line
                x1="82"
                y1="68"
                x2="958"
                y2="68"
                stroke="#252834"
                strokeWidth="2"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, delay: 0.1 }}
              />
              <motion.line
                x1="82"
                y1="68"
                x2="958"
                y2="68"
                stroke="#22D3EE"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.25 }}
              />

              {stages.map((stage, idx) => {
                const cx = 82 + idx * 175
                return (
                  <motion.g
                    key={stage.num}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.1 + idx * 0.08 }}
                  >
                    <rect
                      x={cx - 68}
                      y="24"
                      width="136"
                      height="88"
                      rx="3"
                      fill="#08090D"
                      stroke={stage.accent}
                      strokeOpacity="0.7"
                      strokeWidth="1.25"
                    />
                    <text x={cx - 54} y="46" fill={stage.accent} fontSize="10" fontFamily="JetBrains Mono" letterSpacing="1.5">
                      {tr('STAGE', 'ÉTAPE', 'مرحلة')} {stage.num}
                    </text>
                    <text x={cx - 54} y="74" fill="#F5F5F7" fontSize="16" fontFamily="Space Grotesk" fontWeight="600">
                      {stage.name}
                    </text>
                    <line x1={cx - 54} y1="86" x2={cx + 54} y2="86" stroke="#252834" />
                    <circle cx={cx} cy="112" r="4" fill={stage.accent} />

                    {idx < stages.length - 1 && (
                      <polygon points={`${cx + 80},63 ${cx + 90},68 ${cx + 80},73`} fill="#22D3EE" />
                    )}
                  </motion.g>
                )
              })}

              <motion.path
                d="M 782 120 L 782 148 L 607 148 L 607 124"
                fill="none"
                stroke="#A78BFA"
                strokeWidth="1.25"
                strokeDasharray="4 3"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.65 }}
              />
              <polygon points="602,126 607,117 612,126" fill="#A78BFA" />
              <text x="694" y="160" textAnchor="middle" fill="#A78BFA" fontSize="9.5" fontFamily="JetBrains Mono" letterSpacing="1">
                {tr('TUNE FACTORS · ITERATIONS · REGULARIZATION', 'AJUSTER FACTEURS · ITÉRATIONS · RÉGULARISATION', 'ضبط العوامل · التكرارات · التنظيم')}
              </text>
            </svg>

            <div className="grid grid-cols-6 gap-2.5">
              {stages.map((stage) => (
                <div
                  key={stage.num}
                  className="rounded-sm border border-[#252834]/80 bg-[#08090D]/80 px-2.5 py-2 text-center font-sans text-[clamp(10px,0.84cqw,12px)] leading-snug text-[#858A98]"
                >
                  {stage.detail}
                </div>
              ))}
            </div>
          </div>
        </DiagramFrame>
      </div>
    </SlideLayout>
  )
}
