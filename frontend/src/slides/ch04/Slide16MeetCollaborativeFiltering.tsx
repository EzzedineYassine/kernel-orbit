import { motion, useReducedMotion } from 'framer-motion'
import { ChapterHeader } from '../../components/ChapterHeader'
import { DiagramFrame } from '../../components/DiagramFrame'
import { SplitLayout } from '../../components/SplitLayout'
import { useLanguage } from '../../i18n/useLanguage'
import { SlideLayout } from '../../presentation/SlideLayout'

/** Slide 16 — Meet Collaborative Filtering */
export function Slide16MeetCollaborativeFiltering() {
  const reduced = useReducedMotion()
  const { tr } = useLanguage()

  const points = [
    {
      key: tr('BEYOND SIMPLE OVERLAP', 'AU-DELÀ DU SIMPLE CHEVAUCHEMENT', 'أبعد من التشابه السطحي'),
      accent: '#A78BFA',
      desc: tr(
        'Matrix factorization does not merely find shoppers who bought the exact same item — it captures global structure across the entire matrix.',
        'La factorisation matricielle ne cherche pas seulement des achats identiques — elle capture la structure globale de toute la matrice.',
        'لا يكتفي التحليل المصفوفي بإيجاد من اشترى نفس المنتج — بل يلتقط البنية الشاملة للمصفوفة بأكملها.',
      ),
    },
    {
      key: tr('ZERO MANUAL METADATA', 'ZÉRO MÉTADONNÉE MANUELLE', 'دون بيانات وصفية يدوية'),
      accent: '#22D3EE',
      desc: tr(
        'Even without category tags or hand-coded descriptions, co-purchasing patterns reveal subtle gift affinities automatically.',
        'Même sans tags de catégories, les schémas de co-achat révèlent automatiquement des affinités subtiles entre articles.',
        'حتى دون تصنيفات يدوية، تكشف أنماط الشراء المشترك التوافقات الخفية بين المنتجات تلقائيًا.',
      ),
    },
    {
      key: tr('PERSONALIZED DISCOVERY', 'DÉCOUVERTE PERSONNALISÉE', 'اكتشاف شخصي مخصّص'),
      accent: '#F5F5F7',
      desc: tr(
        'Surfaces niche catalog items tailored to each shopper’s unique history rather than showing everyone the same bestsellers.',
        'Met en avant des articles spécialisés adaptés à l’historique de chaque client plutôt que les mêmes best-sellers pour tous.',
        'يُظهر منتجات متخصّصة تلائم سجل كل متسوق بدلًا من عرض نفس المنتجات الأكثر مبيعًا للجميع.',
      ),
    },
  ]

  return (
    <SlideLayout>
      <SplitLayout
        ratio="5/7"
        left={
          <div className="flex flex-col gap-[2.2cqh]">
            <ChapterHeader
              eyebrow={tr('CHAPTER 04 · MEET THE MODEL', 'CHAPITRE 04 · DÉCOUVRIR LE MODÈLE', 'الفصل 04 · تعرّف على النموذج')}
              title={
                <>
                  {tr('Meet ', 'Découvrir le ', 'تعرّف على ')}
                  <span className="text-[#22D3EE]">{tr('Collaborative Filtering', 'Filtrage Collaboratif', 'التصفية التعاونية')}</span>
                </>
              }
              subtitle={tr(
                'Instead of tagging product attributes manually, collaborative filtering learns shared taste directly from collective purchasing behavior.',
                'Au lieu d’étiqueter manuellement les attributs produits, le filtrage collaboratif apprend les goûts partagés depuis les achats collectifs.',
                'بدلًا من وسم خصائص المنتجات يدويًا، تتعلّم التصفية التعاونية الذوق المشترك مباشرةً من سلوك الشراء الجماعي.',
              )}
              compact
            />

            <div className="flex flex-col gap-2.5">
              {points.map((item, idx) => (
                <motion.div
                  key={item.accent + idx}
                  initial={reduced ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.12 + idx * 0.08 }}
                  className="rounded-sm border border-[#252834] bg-[#11131A]/85 px-4 py-2.5"
                >
                  <div
                    className="font-mono text-[clamp(9.5px,0.78cqw,11px)] tracking-[0.16em]"
                    style={{ color: item.accent }}
                  >
                    {item.key}
                  </div>
                  <p className="mt-1 font-sans text-[clamp(11px,0.92cqw,13px)] leading-snug text-[#858A98]">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        }
        right={
          <DiagramFrame
            figure="FIG 04.A"
            title={tr('LATENT COLLABORATIVE BRIDGE', 'PONT COLLABORATIF LATENT', 'الجسر التعاوني الكامن')}
            meta={tr('CUSTOMERS ↔ FACTORS ↔ PRODUCTS', 'CLIENTS ↔ FACTEURS ↔ PRODUITS', 'عملاء ↔ عوامل ↔ منتجات')}
            caption={tr(
              'Customers and products connect through shared latent dimensions learned jointly across all 220,566 training interactions.',
              'Clients et produits se relient via des dimensions latentes partagées apprises sur les 220 566 interactions d’entraînement.',
              'يترابط العملاء والمنتجات عبر أبعاد كامنة مشتركة متعلَّمة من جميع التفاعلات البالغة 220,566.',
            )}
            className="h-full"
          >
            <svg viewBox="0 0 560 350" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
              <text x="86" y="30" textAnchor="middle" fill="#22D3EE" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="1.6">
                {tr('CUSTOMERS (U)', 'CLIENTS (U)', 'العملاء (U)')}
              </text>
              <text x="280" y="30" textAnchor="middle" fill="#F5F5F7" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="1.6">
                {tr('LATENT FACTORS (k)', 'FACTEURS LATENTS (k)', 'العوامل الكامنة (k)')}
              </text>
              <text x="474" y="30" textAnchor="middle" fill="#A78BFA" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="1.6">
                {tr('PRODUCTS (V)', 'PRODUITS (V)', 'المنتجات (V)')}
              </text>

              {[
                [128, 86, 232, 92, '#22D3EE', 0.7],
                [128, 86, 232, 168, '#22D3EE', 0.35],
                [128, 170, 232, 92, '#22D3EE', 0.45],
                [128, 170, 232, 244, '#22D3EE', 0.75],
                [128, 254, 232, 168, '#22D3EE', 0.8],
                [128, 254, 232, 244, '#22D3EE', 0.35],
              ].map(([x1, y1, x2, y2, c, op], idx) => (
                <motion.line
                  key={`l-${idx}`}
                  x1={x1 as number}
                  y1={y1 as number}
                  x2={x2 as number}
                  y2={y2 as number}
                  stroke={c as string}
                  strokeOpacity={op as number}
                  strokeWidth="1.5"
                  initial={reduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.12 + idx * 0.04 }}
                />
              ))}

              {[
                [328, 92, 412, 74, '#A78BFA', 0.75],
                [328, 92, 412, 142, '#A78BFA', 0.65],
                [328, 168, 412, 142, '#A78BFA', 0.5],
                [328, 168, 412, 210, '#A78BFA', 0.8],
                [328, 244, 412, 210, '#A78BFA', 0.45],
                [328, 244, 412, 278, '#A78BFA', 0.85],
              ].map(([x1, y1, x2, y2, c, op], idx) => (
                <motion.line
                  key={`r-${idx}`}
                  x1={x1 as number}
                  y1={y1 as number}
                  x2={x2 as number}
                  y2={y2 as number}
                  stroke={c as string}
                  strokeOpacity={op as number}
                  strokeWidth="1.5"
                  initial={reduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.25 + idx * 0.04 }}
                />
              ))}

              {[
                { y: 66, label: 'CUST-14911' },
                { y: 150, label: 'CUST-12748' },
                { y: 234, label: 'CUST-17841' },
              ].map((u) => (
                <g key={u.label}>
                  <rect x="28" y={u.y} width="100" height="40" rx="3" fill="#08090D" stroke="#22D3EE" strokeOpacity="0.8" />
                  <text x="78" y={u.y + 24} textAnchor="middle" fill="#F5F5F7" fontSize="10" fontFamily="JetBrains Mono">
                    {u.label}
                  </text>
                </g>
              ))}

              {[
                { y: 72, tag: 'f₁', hint: tr('Latent dim 1', 'Dim. latente 1', 'بُعد كامن 1') },
                { y: 148, tag: 'f₂', hint: tr('Latent dim 2', 'Dim. latente 2', 'بُعد كامن 2') },
                { y: 224, tag: 'fₖ', hint: tr('Latent dim k', 'Dim. latente k', 'بُعد كامن k') },
              ].map((f) => (
                <g key={f.tag}>
                  <rect x="232" y={f.y} width="96" height="40" rx="20" fill="#11131A" stroke="#F5F5F7" strokeOpacity="0.55" />
                  <text x="280" y={f.y + 18} textAnchor="middle" fill="#22D3EE" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">
                    {f.tag}
                  </text>
                  <text x="280" y={f.y + 32} textAnchor="middle" fill="#858A98" fontSize="8.5" fontFamily="JetBrains Mono">
                    {f.hint}
                  </text>
                </g>
              ))}

              {[
                { y: 54, label: 'WICKER BASKETS' },
                { y: 122, label: 'ROSE CANDLES' },
                { y: 190, label: 'CAKESTAND' },
                { y: 258, label: 'PARTY BUNTING' },
              ].map((p) => (
                <g key={p.label}>
                  <rect x="412" y={p.y} width="124" height="40" rx="3" fill="#08090D" stroke="#A78BFA" strokeOpacity="0.8" />
                  <text x="474" y={p.y + 24} textAnchor="middle" fill="#F5F5F7" fontSize="9.5" fontFamily="JetBrains Mono">
                    {p.label}
                  </text>
                </g>
              ))}

              <text x="280" y="330" textAnchor="middle" fill="#858A98" fontSize="9.5" fontFamily="JetBrains Mono">
                {tr(
                  'SHARED LATENT GEOMETRY PREDICTS UNSEEN PAIRS EVEN WITH ZERO DIRECT OVERLAP',
                  'LA GÉOMÉTRIE LATENTE PRÉDIT DES PAIRES INÉDITES MÊME SANS CHEVAUCHEMENT DIRECT',
                  'الهندسة الكامنة المشتركة تتنبأ بأزواج جديدة حتى دون تقاطع مباشر',
                )}
              </text>
            </svg>
          </DiagramFrame>
        }
      />
    </SlideLayout>
  )
}
