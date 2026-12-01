import { motion, useReducedMotion } from 'framer-motion'
import { ChapterHeader } from '../../components/ChapterHeader'
import { DiagramFrame } from '../../components/DiagramFrame'
import { SplitLayout } from '../../components/SplitLayout'
import { useLanguage } from '../../i18n/useLanguage'
import { SlideLayout } from '../../presentation/SlideLayout'

/** Slide 02 — The Central Question */
export function Slide02CentralQuestion() {
  const reduced = useReducedMotion()
  const { tr } = useLanguage()

  return (
    <SlideLayout>
      <SplitLayout
        ratio="5/7"
        left={
          <div className="flex flex-col gap-[2.8cqh]">
            <ChapterHeader
              eyebrow={tr('CHAPTER 01 · THE CENTRAL QUESTION', 'CHAPITRE 01 · LA QUESTION CENTRALE', 'الفصل 01 · السؤال المركزي')}
              title={
                <>
                  {tr('Patterns without ', 'Des motifs sans ', 'أنماط بلا ')}
                  <span className="text-[#22D3EE]">{tr('explicit rules.', 'règles explicites.', 'قواعد صريحة.')}</span>
                </>
              }
              subtitle={tr(
                'How can a computer recognize complex patterns without a human writing every single condition?',
                'Comment un ordinateur peut-il reconnaître des motifs complexes sans qu’un humain écrive chaque condition ?',
                'كيف يستطيع الحاسوب اكتشاف أنماط معقدة دون أن يكتب الإنسان كل شرط يدويًا؟',
              )}
            />

            <div className="flex flex-col gap-3 border-s border-[#252834] ps-4">
              <div>
                <div className="font-mono text-[clamp(9.5px,0.78cqw,11px)] tracking-[0.16em] text-[#A78BFA] uppercase">
                  {tr('The Limit of Handcrafted Logic', 'Les limites de la logique manuelle', 'حدود المنطق اليدوي')}
                </div>
                <p className="mt-1 font-sans text-[clamp(12px,1.05cqw,14.5px)] leading-relaxed text-[#858A98]">
                  {tr(
                    'With thousands of customers and thousands of gift products, writing static ',
                    'Avec des milliers de clients et de produits cadeaux, écrire des règles ',
                    'مع آلاف العملاء وآلاف المنتجات، يصبح كتابة قواعد ',
                  )}
                  <code dir="ltr" className="font-mono text-[#F5F5F7]">if / else</code>
                  {tr(
                    ' merchandising rules for every shopper is impossible.',
                    ' statiques pour chaque acheteur est impossible.',
                    ' ثابتة لكل متسوق أمرًا مستحيلًا.',
                  )}
                </p>
              </div>
              <div>
                <div className="font-mono text-[clamp(9.5px,0.78cqw,11px)] tracking-[0.16em] text-[#22D3EE] uppercase">
                  {tr('The Shift', 'Le changement de paradigme', 'التحوّل')}
                </div>
                <p className="mt-1 font-sans text-[clamp(12px,1.05cqw,14.5px)] leading-relaxed text-[#858A98]">
                  {tr(
                    'Instead of encoding answers manually, we let the machine infer structure directly from observed examples.',
                    'Au lieu d’encoder les réponses à la main, nous laissons la machine déduire la structure directement des exemples observés.',
                    'بدلًا من برمجة الإجابات يدويًا، ندع الآلة تستنتج البنية مباشرةً من الأمثلة المُلاحَظة.',
                  )}
                </p>
              </div>
            </div>
          </div>
        }
        right={
          <DiagramFrame
            figure="FIG 01.B"
            title={tr('BRITTLE RULES VS. LEARNED STRUCTURE', 'RÈGLES RIGIDES VS. STRUCTURE APPRISE', 'قواعد هشة مقابل بنية متعلَّمة')}
            caption={tr(
              'Static thresholds fracture on edge cases; learned boundaries adapt to the geometry of data.',
              'Les seuils statiques cèdent sur les cas limites ; les frontières apprises s’adaptent à la géométrie des données.',
              'تنهار القواعد الثابتة أمام الحالات الخاصة، بينما تتكيف البنية المتعلَّمة مع هندسة البيانات.',
            )}
            className="h-full"
          >
            <svg viewBox="0 0 600 360" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
              <rect x="16" y="18" width="256" height="324" rx="3" fill="#08090D" stroke="#252834" />
              <text x="32" y="42" fill="#858A98" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="1.5">
                {tr('EXPLICIT RULE TREE', 'ARBRE DE RÈGLES', 'شجرة قواعد صريحة')}
              </text>

              {[
                { y: 66, text: 'if (bought_mug && month == 12)' },
                { y: 108, text: 'else if (country == UK && ...)' },
                { y: 150, text: 'else if (qty > 6 && gift == 1)' },
                { y: 192, text: 'else if (edge_case_419 == true)' },
              ].map((rule, idx) => (
                <motion.g
                  key={rule.y}
                  initial={reduced ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.15 + idx * 0.08 }}
                >
                  <rect x="30" y={rule.y} width="228" height="30" rx="2" fill="#11131A" stroke="#252834" />
                  <text x="40" y={rule.y + 19} fill="#858A98" fontSize="10" fontFamily="JetBrains Mono">
                    {rule.text}
                  </text>
                </motion.g>
              ))}

              <rect x="30" y="242" width="228" height="44" rx="2" fill="#11131A" stroke="#A78BFA" strokeDasharray="4 4" />
              <text x="144" y="261" textAnchor="middle" fill="#A78BFA" fontSize="10" fontFamily="JetBrains Mono">
                {tr('UNSEEN VARIATION', 'VARIATION INÉDITE', 'حالة غير متوقعة')}
              </text>
              <text x="144" y="277" textAnchor="middle" fill="#858A98" fontSize="9.5" fontFamily="Inter">
                {tr('Breaks when data shifts', 'Échoue si les données changent', 'تنهار عند تغيّر البيانات')}
              </text>

              <text x="144" y="324" textAnchor="middle" fill="#858A98" fontSize="10" fontFamily="JetBrains Mono">
                {tr('COMPLEXITY: EXPLODES', 'COMPLEXITÉ : EXPLOSE', 'التعقيد: يتضخم بسرعة')}
              </text>

              <line x1="286" y1="180" x2="314" y2="180" stroke="#22D3EE" strokeWidth="1.5" />
              <polygon points="314,175 324,180 314,185" fill="#22D3EE" />

              <rect x="334" y="18" width="250" height="324" rx="3" fill="#08090D" stroke="#252834" />
              <text x="350" y="42" fill="#22D3EE" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="1.5">
                {tr('LEARNED PATTERN SPACE', 'ESPACE DE MOTIFS APPRIS', 'فضاء الأنماط المتعلَّمة')}
              </text>

              <line x1="364" y1="288" x2="562" y2="288" stroke="#252834" />
              <line x1="364" y1="68" x2="364" y2="288" stroke="#252834" />

              <motion.path
                d="M 374 265 C 430 245, 455 170, 488 145 C 515 125, 540 105, 558 84"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="2"
                strokeDasharray="5 4"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.25 }}
              />

              {[
                [394, 198],
                [412, 165],
                [430, 140],
                [388, 152],
                [418, 118],
                [446, 108],
                [402, 104],
              ].map(([cx, cy], i) => (
                <motion.circle
                  key={`a-${i}`}
                  cx={cx}
                  cy={cy}
                  r="4.5"
                  fill="#22D3EE"
                  initial={reduced ? false : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.2 + i * 0.04 }}
                />
              ))}

              {[
                [476, 250],
                [504, 232],
                [532, 206],
                [512, 180],
                [544, 156],
                [488, 205],
                [538, 250],
              ].map(([cx, cy], i) => (
                <motion.circle
                  key={`b-${i}`}
                  cx={cx}
                  cy={cy}
                  r="4.5"
                  fill="#A78BFA"
                  initial={reduced ? false : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.35 + i * 0.04 }}
                />
              ))}

              <motion.g
                initial={reduced ? false : { opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.7 }}
              >
                <circle cx="468" cy="182" r="11" fill="none" stroke="#F5F5F7" strokeWidth="1" strokeDasharray="2 2" />
                <circle cx="468" cy="182" r="4" fill="#F5F5F7" />
              </motion.g>

              <text x="459" y="324" textAnchor="middle" fill="#22D3EE" fontSize="10" fontFamily="JetBrains Mono">
                {tr('GENERALIZES FROM EXAMPLES', 'GÉNÉRALISE PAR L’EXEMPLE', 'يعمّم انطلاقًا من الأمثلة')}
              </text>
            </svg>
          </DiagramFrame>
        }
      />
    </SlideLayout>
  )
}
