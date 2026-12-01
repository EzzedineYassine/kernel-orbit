import { motion, useReducedMotion } from 'framer-motion'
import { ChapterHeader } from '../../components/ChapterHeader'
import { DiagramFrame } from '../../components/DiagramFrame'
import { SplitLayout } from '../../components/SplitLayout'
import { useLanguage } from '../../i18n/useLanguage'
import { SlideLayout } from '../../presentation/SlideLayout'

/** Slide 04 — Machine Learning (AI → ML → DL nested diagram) */
export function Slide04MachineLearning() {
  const reduced = useReducedMotion()
  const { tr } = useLanguage()

  const tiers = [
    {
      tag: tr('ARTIFICIAL INTELLIGENCE', 'INTELLIGENCE ARTIFICIELLE', 'الذكاء الاصطناعي'),
      color: '#858A98',
      text: tr(
        'Any system exhibiting goal-directed intelligent behavior.',
        'Tout système présentant un comportement intelligent orienté vers un objectif.',
        'أي نظام يُظهر سلوكًا ذكيًا موجّهًا نحو هدف.',
      ),
    },
    {
      tag: tr('MACHINE LEARNING', 'APPRENTISSAGE AUTOMATIQUE', 'تعلّم الآلة'),
      color: '#A78BFA',
      text: tr(
        'Algorithms that learn latent structure from data (Matrix Factorization, Trees, Linear Models).',
        'Algorithmes extrayant une structure latente des données (Factorisation Matricielle, Arbres, Modèles linéaires).',
        'خوارزميات تتعلّم البنية الكامنة من البيانات (التحليل المصفوفي، الأشجار، النماذج الخطية).',
      ),
    },
    {
      tag: tr('DEEP LEARNING', 'APPRENTISSAGE PROFOND', 'التعلّم العميق'),
      color: '#22D3EE',
      text: tr(
        'Multi-layer neural networks learning hierarchical representations.',
        'Réseaux de neurones multicouches apprenant des représentations hiérarchiques.',
        'شبكات عصبية متعددة الطبقات تتعلّم تمثيلات هرمية.',
      ),
    },
  ]

  return (
    <SlideLayout>
      <SplitLayout
        ratio="5/7"
        left={
          <div className="flex flex-col gap-[2.4cqh]">
            <ChapterHeader
              eyebrow={tr('CHAPTER 01 · MACHINE LEARNING', 'CHAPITRE 01 · MACHINE LEARNING', 'الفصل 01 · تعلّم الآلة')}
              title={
                <>
                  {tr('A focused subset of ', 'Un sous-ensemble ciblé de ', 'فرع متخصّص داخل ')}
                  <span className="text-[#22D3EE]">{tr('AI.', 'l’IA.', 'الذكاء الاصطناعي.')}</span>
                </>
              }
              subtitle={tr(
                'Machine Learning builds mathematical models that extract patterns directly from empirical data.',
                'L’apprentissage automatique construit des modèles mathématiques qui extraient des motifs directement des données empiriques.',
                'يبني تعلّم الآلة نماذج رياضية تستخلص الأنماط مباشرةً من البيانات الواقعية.',
              )}
            />

            <div className="flex flex-col gap-2.5">
              {tiers.map((tier) => (
                <div
                  key={tier.color}
                  className="rounded-sm border border-[#252834] bg-[#11131A]/80 px-4 py-2.5"
                >
                  <div className="flex items-center gap-2 font-mono text-[clamp(9.5px,0.78cqw,11px)] tracking-[0.16em]" style={{ color: tier.color }}>
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tier.color }} />
                    {tier.tag}
                  </div>
                  <p className="mt-1 font-sans text-[clamp(11.5px,0.96cqw,13.5px)] text-[#858A98]">{tier.text}</p>
                </div>
              ))}
            </div>
          </div>
        }
        right={
          <DiagramFrame
            figure="FIG 01.D"
            title={tr('CONCENTRIC TAXONOMY', 'TAXONOMIE CONCENTRIQUE', 'التصنيف المتداخل')}
            meta="AI ⊃ ML ⊃ DL"
            caption={tr(
              'Every Deep Learning model is Machine Learning, and every Machine Learning model is AI — not vice versa.',
              'Tout modèle de Deep Learning est du Machine Learning, et tout Machine Learning relève de l’IA — l’inverse est faux.',
              'كل نموذج تعلّم عميق هو تعلّم آلة، وكل تعلّم آلة ينتمي للذكاء الاصطناعي — وليس العكس.',
            )}
            className="h-full"
          >
            <svg viewBox="0 0 580 380" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
              <motion.circle
                cx="225"
                cy="192"
                r="164"
                fill="#0D0F16"
                stroke="#858A98"
                strokeOpacity="0.55"
                strokeWidth="1.25"
                initial={reduced ? false : { scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45 }}
              />
              <motion.circle
                cx="225"
                cy="214"
                r="116"
                fill="#A78BFA"
                fillOpacity="0.1"
                stroke="#A78BFA"
                strokeWidth="1.75"
                initial={reduced ? false : { scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.14 }}
              />
              <motion.circle
                cx="225"
                cy="242"
                r="62"
                fill="#22D3EE"
                fillOpacity="0.14"
                stroke="#22D3EE"
                strokeWidth="1.5"
                initial={reduced ? false : { scale: 0.84, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.28 }}
              />

              <text x="225" y="64" textAnchor="middle" fill="#858A98" fontSize="11" fontFamily="JetBrains Mono" letterSpacing="1.8">
                {tr('ARTIFICIAL INTELLIGENCE', 'INTELLIGENCE ARTIFICIELLE', 'الذكاء الاصطناعي')}
              </text>
              <text x="225" y="136" textAnchor="middle" fill="#A78BFA" fontSize="11.5" fontFamily="JetBrains Mono" letterSpacing="1.5">
                {tr('MACHINE LEARNING', 'MACHINE LEARNING', 'تعلّم الآلة')}
              </text>
              <text x="225" y="246" textAnchor="middle" fill="#22D3EE" fontSize="11" fontFamily="JetBrains Mono" letterSpacing="1.2">
                {tr('DEEP LEARNING', 'DEEP LEARNING', 'التعلّم العميق')}
              </text>

              <line x1="364" y1="88" x2="416" y2="88" stroke="#858A98" strokeOpacity="0.5" strokeDasharray="3 3" />
              <circle cx="364" cy="88" r="3" fill="#858A98" />
              <text x="424" y="84" fill="#F5F5F7" fontSize="11" fontFamily="Space Grotesk" fontWeight="600">
                {tr('Rule Engines & Search', 'Moteurs de règles', 'محركات القواعد والبحث')}
              </text>
              <text x="424" y="100" fill="#858A98" fontSize="10" fontFamily="JetBrains Mono">
                {tr('Handcrafted logic', 'Logique manuelle', 'منطق مُبرمَج يدويًا')}
              </text>

              <line x1="336" y1="184" x2="416" y2="184" stroke="#A78BFA" />
              <circle cx="336" cy="184" r="3.5" fill="#A78BFA" />
              <text x="424" y="180" fill="#A78BFA" fontSize="11.5" fontFamily="Space Grotesk" fontWeight="600">
                ALS · Matrix Factorization
              </text>
              <text x="424" y="196" fill="#858A98" fontSize="10" fontFamily="JetBrains Mono">
                {tr('Collaborative Filtering · ORBIT', 'Filtrage collaboratif · ORBIT', 'تصفية تعاونية · ORBIT')}
              </text>

              <line x1="286" y1="252" x2="416" y2="252" stroke="#22D3EE" strokeDasharray="3 3" />
              <circle cx="286" cy="252" r="3" fill="#22D3EE" />
              <text x="424" y="248" fill="#F5F5F7" fontSize="11" fontFamily="Space Grotesk" fontWeight="600">
                {tr('Neural Networks', 'Réseaux neuronaux', 'الشبكات العصبية')}
              </text>
              <text x="424" y="264" fill="#858A98" fontSize="10" fontFamily="JetBrains Mono">
                Transformers · CNNs
              </text>
            </svg>
          </DiagramFrame>
        }
      />
    </SlideLayout>
  )
}
