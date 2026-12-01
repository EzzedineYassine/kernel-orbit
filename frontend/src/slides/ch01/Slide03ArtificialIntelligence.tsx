import { motion, useReducedMotion } from 'framer-motion'
import { ChapterHeader } from '../../components/ChapterHeader'
import { DiagramFrame } from '../../components/DiagramFrame'
import { SplitLayout } from '../../components/SplitLayout'
import { useLanguage } from '../../i18n/useLanguage'
import { SlideLayout } from '../../presentation/SlideLayout'

/** Slide 03 — Artificial Intelligence */
export function Slide03ArtificialIntelligence() {
  const reduced = useReducedMotion()
  const { tr } = useLanguage()

  const capabilities = [
    {
      code: '01',
      name: tr('Perception', 'Perception', 'الإدراك'),
      desc: tr(
        'Extract structured signals from vision, audio, and sensors.',
        'Extraire des signaux structurés de la vision, de l’audio et des capteurs.',
        'استخراج إشارات منظمة من الرؤية والصوت والمستشعرات.',
      ),
    },
    {
      code: '02',
      name: tr('Reasoning', 'Raisonnement', 'الاستدلال'),
      desc: tr(
        'Infer conclusions and evaluate constraints under uncertainty.',
        'Déduire des conclusions et évaluer des contraintes dans l’incertitude.',
        'استنتاج القرارات وتقييم القيود في ظل عدم اليقين.',
      ),
    },
    {
      code: '03',
      name: tr('Decision', 'Décision', 'اتخاذ القرار'),
      desc: tr(
        'Select actions that optimize a defined objective.',
        'Choisir des actions optimisant un objectif défini.',
        'اختيار الإجراءات التي تحسّن هدفًا محددًا.',
      ),
    },
    {
      code: '04',
      name: tr('Learning', 'Apprentissage', 'التعلّم'),
      desc: tr(
        'Improve performance automatically as new data arrives.',
        'Améliorer automatiquement les performances avec de nouvelles données.',
        'تحسين الأداء تلقائيًا كلما وصلت بيانات جديدة.',
      ),
    },
  ]

  const pillars = [
    {
      x: 52,
      y: 74,
      w: 220,
      h: 110,
      tag: tr('SYMBOLIC AI', 'IA SYMBOLIQUE', 'الذكاء الرمزي'),
      sub: tr('Search · Logic · Heuristics', 'Recherche · Logique · Heuristiques', 'البحث · المنطق · الاستدلال'),
      accent: '#858A98',
    },
    {
      x: 288,
      y: 74,
      w: 220,
      h: 110,
      tag: tr('PLANNING & CONTROL', 'PLANIFICATION', 'التخطيط والتحكم'),
      sub: tr('Optimization · Robotics', 'Optimisation · Robotique', 'التحسين · الروبوتات'),
      accent: '#858A98',
    },
    {
      x: 52,
      y: 200,
      w: 220,
      h: 112,
      tag: tr('KNOWLEDGE SYSTEMS', 'SYSTÈMES DE SAVOIR', 'أنظمة المعرفة'),
      sub: tr('Graphs · Ontologies', 'Graphes · Ontologies', 'الرسوم البيانية · الأنطولوجيا'),
      accent: '#858A98',
    },
    {
      x: 288,
      y: 200,
      w: 220,
      h: 112,
      tag: tr('MACHINE LEARNING', 'MACHINE LEARNING', 'تعلّم الآلة'),
      sub: tr('Models learned from data', 'Modèles appris sur les données', 'نماذج متعلَّمة من البيانات'),
      accent: '#22D3EE',
    },
  ]

  return (
    <SlideLayout>
      <SplitLayout
        ratio="5/7"
        left={
          <div className="flex flex-col gap-[2.4cqh]">
            <ChapterHeader
              eyebrow={tr('CHAPTER 01 · ARTIFICIAL INTELLIGENCE', 'CHAPITRE 01 · INTELLIGENCE ARTIFICIELLE', 'الفصل 01 · الذكاء الاصطناعي')}
              title={
                <>
                  {tr('Engineering ', 'Concevoir un comportement ', 'هندسة السلوك ')}
                  <span className="text-[#A78BFA]">{tr('intelligent', 'intelligent.', 'الذكي.')}</span>
                  {tr(' behavior.', '', '')}
                </>
              }
              subtitle={tr(
                'Artificial Intelligence is the broad scientific discipline of building systems capable of performing tasks that typically require human cognition.',
                'L’Intelligence Artificielle est la discipline scientifique visant à concevoir des systèmes capables d’accomplir des tâches exigeant habituellement la cognition humaine.',
                'الذكاء الاصطناعي هو التخصص العلمي الواسع لبناء أنظمة قادرة على أداء مهام تتطلب عادةً الإدراك البشري.',
              )}
            />

            <div className="grid grid-cols-1 gap-2">
              {capabilities.map((cap, idx) => (
                <motion.div
                  key={cap.code}
                  initial={reduced ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.15 + idx * 0.07 }}
                  className="flex items-baseline gap-3 rounded-sm border border-[#252834] bg-[#11131A]/80 px-3.5 py-2"
                >
                  <span className="font-mono text-[clamp(10px,0.8cqw,11px)] text-[#22D3EE]">{cap.code}</span>
                  <span className="shrink-0 font-display text-[clamp(12px,1.02cqw,14px)] font-medium text-[#F5F5F7]">
                    {cap.name}
                  </span>
                  <span className="text-[clamp(11px,0.92cqw,13px)] text-[#858A98]">{cap.desc}</span>
                </motion.div>
              ))}
            </div>
          </div>
        }
        right={
          <DiagramFrame
            figure="FIG 01.C"
            title={tr('AI CAPABILITY ARCHITECTURE', 'ARCHITECTURE DE L’IA', 'بنية قدرات الذكاء الاصطناعي')}
            meta={tr('SCOPE: DISCIPLINE', 'PORTÉE : DISCIPLINE', 'النطاق: التخصص')}
            caption={tr(
              'AI encompasses both symbolic rule systems and statistical learning — Machine Learning is one core engine inside it.',
              'L’IA englobe les systèmes symboliques et l’apprentissage statistique — le Machine Learning en est un moteur clé.',
              'يشمل الذكاء الاصطناعي الأنظمة الرمزية والتعلّم الإحصائي — وتعلّم الآلة هو محرك أساسي بداخله.',
            )}
            className="h-full"
          >
            <svg viewBox="0 0 560 360" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
              <motion.rect
                x="28"
                y="24"
                width="504"
                height="312"
                rx="4"
                fill="#08090D"
                stroke="#A78BFA"
                strokeWidth="1.25"
                initial={reduced ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
              />
              <text x="48" y="50" fill="#A78BFA" fontSize="11" fontFamily="JetBrains Mono" letterSpacing="2">
                {tr('ARTIFICIAL INTELLIGENCE (UMBRELLA FIELD)', 'INTELLIGENCE ARTIFICIELLE (DOMAINE GLOBAL)', 'الذكاء الاصطناعي (المجال الشامل)')}
              </text>

              {pillars.map((box, idx) => (
                <motion.g
                  key={box.x + '-' + box.y}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.2 + idx * 0.08 }}
                >
                  <rect
                    x={box.x}
                    y={box.y}
                    width={box.w}
                    height={box.h}
                    rx="3"
                    fill={box.accent === '#22D3EE' ? '#11131A' : '#0D0F15'}
                    stroke={box.accent === '#22D3EE' ? '#22D3EE' : '#252834'}
                    strokeWidth={box.accent === '#22D3EE' ? '1.5' : '1'}
                  />
                  <circle cx={box.x + 18} cy={box.y + 24} r="3.5" fill={box.accent} />
                  <text x={box.x + 30} y={box.y + 28} fill="#F5F5F7" fontSize="11.5" fontFamily="Space Grotesk" fontWeight="600">
                    {box.tag}
                  </text>
                  <text x={box.x + 18} y={box.y + 56} fill="#858A98" fontSize="11" fontFamily="Inter">
                    {box.sub}
                  </text>
                  {box.accent === '#22D3EE' && (
                    <text x={box.x + 18} y={box.y + 92} fill="#22D3EE" fontSize="9.5" fontFamily="JetBrains Mono" letterSpacing="1.4">
                      {tr('FOCUS OF ORBIT →', 'CŒUR D’ORBIT →', 'محور مشروع ORBIT ←')}
                    </text>
                  )}
                </motion.g>
              ))}
            </svg>
          </DiagramFrame>
        }
      />
    </SlideLayout>
  )
}
