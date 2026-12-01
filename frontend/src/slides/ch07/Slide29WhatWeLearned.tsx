import { motion, useReducedMotion } from 'framer-motion'
import { ChapterHeader } from '../../components/ChapterHeader'
import { useLanguage } from '../../i18n/useLanguage'
import { SlideLayout } from '../../presentation/SlideLayout'

/** Slide 29 — What We Learned (ORBIT 5-Point Synthesis) */
export function Slide29WhatWeLearned() {
  const reduced = useReducedMotion()
  const { tr } = useLanguage()

  const takeaways = [
    {
      num: '01',
      stage: tr('IMPLICIT SIGNAL', 'SIGNAL IMPLICITE', 'إشارة ضمنية'),
      title: tr('Purchases are confidence, not star ratings', 'Les achats sont des signaux de confiance', 'المشتريات تعبّر عن الثقة لا تقييمات النجوم'),
      desc: tr(
        'Cleaning UCI retail logs and applying log(1 + purchases) tames wholesale spikes without inventing ratings.',
        'Nettoyer UCI Retail et appliquer ln(1 + achats) atténue les pics de gros sans inventer de notes.',
        'تنظيف سجلات UCI وتطبيق ln(1 + purchases) يضبط طلبات الجملة دون اختلاق تقييمات.',
      ),
      accent: '#22D3EE',
    },
    {
      num: '02',
      stage: tr('FACTORIZATION', 'FACTORISATION', 'التحليل المصفوفي'),
      title: tr('Sparse matrices compress into latent taste', 'Les matrices creuses se compressent en goûts latents', 'المصفوفات المتناثرة تُضغط إلى أذواق كامنة'),
      desc: tr(
        'Approximating R ≈ U × Vᵀ discovers shared structure across 3,751 shoppers and 3,049 gift items.',
        'Approcher R ≈ U × Vᵀ découvre la structure partagée entre 3 751 clients et 3 049 produits.',
        'تقريب R ≈ U × Vᵀ يكشف البنية المشتركة بين 3,751 متسوقًا و3,049 منتجًا.',
      ),
      accent: '#A78BFA',
    },
    {
      num: '03',
      stage: tr('OPTIMIZATION', 'OPTIMISATION', 'التحسين'),
      title: tr('ALS alternates closed-form solves', 'ALS alterne des résolutions analytiques', 'ALS يتناوب في حل معادلات مغلقة الصيغة'),
      desc: tr(
        'Fixing V to solve U, then fixing U to solve V with L₂ regularization makes implicit learning fast and stable.',
        'Fixer V pour résoudre U puis fixer U pour résoudre V avec régularisation L₂ rend l’apprentissage rapide et stable.',
        'تثبيت V لحل U ثم تثبيت U لحل V مع تنظيم L₂ يجعل التعلّم الضمني سريعًا ومستقرًا.',
      ),
      accent: '#22D3EE',
    },
    {
      num: '04',
      stage: tr('EVALUATION', 'ÉVALUATION', 'التقييم'),
      title: tr('Chronological ranking beats popularity', 'Le classement temporel bat la popularité', 'الترتيب الزمني يتفوق على معيار الشعبية'),
      desc: tr(
        'Precision@K, Recall@K, MAP@K, NDCG@K, and Coverage prove real personalized lift on unseen future orders.',
        'Precision@K, Recall@K, MAP@K, NDCG@K et Couverture prouvent un gain réel sur les achats futurs.',
        'تُثبت مقاييس Precision وRecall وMAP وNDCG والتغطية تحسنًا حقيقيًا على المشتريات المستقبلية.',
      ),
      accent: '#A78BFA',
    },
    {
      num: '05',
      stage: tr('HUMILITY', 'HUMILITÉ', 'المسؤولية'),
      title: tr('Design around collaborative limits', 'Concevoir autour des limites collaboratives', 'التصميم الواعي حول حدود التصفية التعاونية'),
      desc: tr(
        'Cold-start users, sparsity, popularity skew, and shifting intent demand hybrid fallbacks and continuous monitoring.',
        'Démarrage à froid, creusité, biais de popularité et évolution des goûts exigent des replis hybrides et un suivi continu.',
        'البداية الباردة والتناثر وانحياز الشعبية وتغيّر الذوق تتطلب حلولًا هجينة ومراقبة مستمرة.',
      ),
      accent: '#F5F5F7',
    },
  ]

  return (
    <SlideLayout>
      <div className="col-span-12 flex h-full min-h-0 flex-col gap-[1.6cqh]">
        <ChapterHeader
          eyebrow={tr('CHAPTER 07 · SYNTHESIS', 'CHAPITRE 07 · SYNTHÈSE', 'الفصل 07 · الخلاصة')}
          title={
            <>
              {tr('What we ', 'Ce que nous avons ', 'ما الذي ')}
              <span className="text-[#A78BFA]">{tr('learned.', 'appris.', 'تعلّمناه.')}</span>
            </>
          }
          subtitle={tr(
            'Five engineering principles connecting historical checkout logs to responsible personalized recommendations.',
            'Cinq principes d’ingénierie reliant les journaux de commandes à des recommandations personnalisées responsables.',
            'خمسة مبادئ هندسية تربط سجلات المشتريات التاريخية بتوصيات شخصية مسؤولة.',
          )}
          compact
        />

        <div className="relative grid min-h-0 flex-1 grid-rows-5 gap-[1cqh] ps-6">
          <span
            className="pointer-events-none absolute top-3 bottom-3 start-2 w-px bg-gradient-to-b from-[#22D3EE] via-[#A78BFA] to-[#252834]"
            aria-hidden
          />

          {takeaways.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={reduced ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.08 + idx * 0.07 }}
              className="relative flex min-h-0 items-center justify-between gap-3 rounded-sm border border-[#252834] bg-[#11131A]/85 px-4"
            >
              <span
                className="pointer-events-none absolute -start-[20px] h-2.5 w-2.5 rounded-full border border-[#08090D]"
                style={{ backgroundColor: item.accent }}
                aria-hidden
              />

              <div className="flex min-w-0 items-baseline gap-3">
                <span
                  className="shrink-0 font-mono text-[clamp(11px,0.98cqw,14px)] font-semibold"
                  style={{ color: item.accent }}
                >
                  {item.num}
                </span>
                <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span className="font-display text-[clamp(13px,1.12cqw,16.5px)] font-semibold text-[#F5F5F7]">
                    {item.title}
                  </span>
                  <span className="font-sans text-[clamp(10.5px,0.88cqw,12.5px)] text-[#858A98]">
                    {item.desc}
                  </span>
                </div>
              </div>

              <span className="shrink-0 rounded-sm border border-[#252834] bg-[#08090D] px-2 py-0.5 font-mono text-[clamp(8.5px,0.68cqw,10px)] tracking-[0.14em] text-[#858A98]">
                {item.stage}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  )
}
