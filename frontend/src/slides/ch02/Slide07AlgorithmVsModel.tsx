import { motion, useReducedMotion } from 'framer-motion'
import { ChapterHeader } from '../../components/ChapterHeader'
import { DiagramFrame } from '../../components/DiagramFrame'
import { useLanguage } from '../../i18n/useLanguage'
import { SlideLayout } from '../../presentation/SlideLayout'

/** Slide 07 — Algorithm vs. Model */
export function Slide07AlgorithmVsModel() {
  const reduced = useReducedMotion()
  const { tr } = useLanguage()

  return (
    <SlideLayout>
      <div className="col-span-12 flex h-full min-h-0 flex-col gap-[2.2cqh]">
        <ChapterHeader
          eyebrow={tr('CHAPTER 02 · PRECISION IN TERMINOLOGY', 'CHAPITRE 02 · PRÉCISION TERMINOLOGIQUE', 'الفصل 02 · دقّة المصطلحات')}
          title={
            <>
              {tr('Algorithm ', 'Algorithme ', 'الخوارزمية ')}
              <span className="text-[#858A98]">{tr('vs.', 'vs.', 'مقابل')}</span>{' '}
              <span className="text-[#22D3EE]">{tr('Model', 'Modèle', 'النموذج')}</span>
            </>
          }
          subtitle={tr(
            'One is the optimization recipe before seeing transactions; the other is the trained factor artifact storing learned taste.',
            'L’un est la recette d’optimisation avant de voir les transactions ; l’autre est l’artefact entraîné stockant les préférences apprises.',
            'أحدهما وصفة التحسين قبل رؤية البيانات، والآخر هو النموذج المدرَّب الذي يحفظ الأذواق المتعلَّمة.',
          )}
          compact
        />

        <div className="grid min-h-0 flex-1 grid-cols-12 gap-[2cqw]">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="col-span-4 flex min-h-0 flex-col justify-between rounded-sm border border-[#252834] bg-[#11131A]/90 p-[clamp(14px,1.5cqw,22px)]"
          >
            <div>
              <div className="font-mono text-[clamp(9.5px,0.78cqw,11px)] tracking-[0.2em] text-[#A78BFA] uppercase">
                {tr('01 · THE PROCEDURE', '01 · LA PROCÉDURE', '01 · الإجراء')}
              </div>
              <h2 className="mt-2 font-display text-[clamp(20px,1.9cqw,28px)] font-semibold text-[#F5F5F7]">
                {tr('Algorithm', 'Algorithme', 'الخوارزمية')}
              </h2>
              <p className="mt-2 font-sans text-[clamp(11.5px,1cqw,14px)] leading-relaxed text-[#858A98]">
                {tr(
                  'Alternating Least Squares (ALS) — the iterative math procedure that solves regularized least-squares steps for latent factors.',
                  'Moindres Carrés Alternés (ALS) — la procédure mathématique itérative résolvant les étapes de régression régularisée pour trouver les facteurs latents.',
                  'المربعات الصغرى المتناوبة (ALS) — الإجراء الرياضي التكراري الذي يحل معادلات منتظمة لإيجاد العوامل الكامنة.',
                )}
              </p>
            </div>

            <div dir="ltr" className="mt-3 rounded-sm border border-[#252834] bg-[#08090D] p-3 font-mono text-[clamp(9.5px,0.8cqw,11.5px)] text-[#A78BFA]">
              <div className="text-[#858A98]">{tr('# Unfitted specification', '# Spécification non entraînée', '# توصيف قبل التدريب')}</div>
              <div>AlternatingLeastSquares(k=32)</div>
              <div className="mt-1 text-[#858A98]">
                {tr('State: no customer or item factors', 'État : aucun facteur appris', 'الحالة: لا توجد عوامل بعد')}
              </div>
            </div>
          </motion.div>

          <div className="col-span-4 flex min-h-0 flex-col">
            <DiagramFrame figure="FIG 02.B" title={tr('TRAINING TRANSFORMATION', 'TRANSFORMATION PAR ENTRAÎNEMENT', 'تحوّل التدريب')} className="h-full">
              <svg viewBox="0 0 320 260" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
                <rect x="44" y="16" width="232" height="50" rx="3" fill="#08090D" stroke="#A78BFA" strokeOpacity="0.7" />
                <text x="160" y="38" textAnchor="middle" fill="#A78BFA" fontSize="10.5" fontFamily="JetBrains Mono">
                  {tr('ALS ALGORITHM', 'ALGORITHME ALS', 'خوارزمية ALS')}
                </text>
                <text x="160" y="54" textAnchor="middle" fill="#858A98" fontSize="9.5" fontFamily="Inter">
                  factors · iterations · λ · α
                </text>

                <text x="160" y="86" textAnchor="middle" fill="#858A98" fontSize="16" fontFamily="JetBrains Mono">
                  +
                </text>

                <rect x="44" y="96" width="232" height="50" rx="3" fill="#08090D" stroke="#252834" />
                <text x="160" y="118" textAnchor="middle" fill="#F5F5F7" fontSize="10.5" fontFamily="JetBrains Mono">
                  {tr('SPARSE MATRIX R_train', 'MATRICE CREUSE R_train', 'المصفوفة المتناثرة R_train')}
                </text>
                <text x="160" y="134" textAnchor="middle" fill="#858A98" fontSize="9.5" fontFamily="Inter">
                  {tr('3,751 customers × 3,049 products', '3 751 clients × 3 049 produits', '3,751 عميلًا × 3,049 منتجًا')}
                </text>

                <motion.line
                  x1="160"
                  y1="146"
                  x2="160"
                  y2="184"
                  stroke="#22D3EE"
                  strokeWidth="1.75"
                  initial={reduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.25 }}
                />
                <polygon points="155,184 160,194 165,184" fill="#22D3EE" />
                <text x="172" y="174" fill="#22D3EE" fontSize="9.5" fontFamily="JetBrains Mono">
                  .fit()
                </text>

                <rect x="34" y="196" width="252" height="52" rx="3" fill="#22D3EE" fillOpacity="0.1" stroke="#22D3EE" strokeWidth="1.5" />
                <text x="160" y="218" textAnchor="middle" fill="#22D3EE" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">
                  {tr('FITTED FACTOR MATRICES (U, V)', 'MATRICES APPRISES (U, V)', 'مصفوفات العوامل المدرَّبة (U, V)')}
                </text>
                <text x="160" y="236" textAnchor="middle" fill="#F5F5F7" fontSize="9.5" fontFamily="Inter">
                  {tr('Ready for .recommend(customer_id)', 'Prêt pour .recommend(customer_id)', 'جاهز لـ .recommend(customer_id)')}
                </text>
              </svg>
            </DiagramFrame>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.22 }}
            className="col-span-4 flex min-h-0 flex-col justify-between rounded-sm border border-[#22D3EE]/50 bg-[#11131A]/90 p-[clamp(14px,1.5cqw,22px)]"
          >
            <div>
              <div className="font-mono text-[clamp(9.5px,0.78cqw,11px)] tracking-[0.2em] text-[#22D3EE] uppercase">
                {tr('02 · THE ARTIFACT', '02 · L’ARTEFACT', '02 · النموذج الناتج')}
              </div>
              <h2 className="mt-2 font-display text-[clamp(20px,1.9cqw,28px)] font-semibold text-[#F5F5F7]">
                {tr('Model', 'Modèle', 'النموذج')}
              </h2>
              <p className="mt-2 font-sans text-[clamp(11.5px,1cqw,14px)] leading-relaxed text-[#858A98]">
                {tr(
                  'The concrete factor matrices U (customer embeddings) and V (product embeddings) learned from historical gift purchases.',
                  'Les matrices concrètes U (représentations clients) et V (représentations produits) apprises des achats historiques.',
                  'المصفوفتان الفعليتان U (تمثيلات العملاء) وV (تمثيلات المنتجات) المتعلَّمتان من سجل المشتريات.',
                )}
              </p>
            </div>

            <div dir="ltr" className="mt-3 rounded-sm border border-[#22D3EE]/35 bg-[#08090D] p-3 font-mono text-[clamp(9.5px,0.8cqw,11.5px)] text-[#22D3EE]">
              <div className="text-[#858A98]">{tr('# Learned representations in RAM', '# Représentations en mémoire', '# التمثيلات المتعلَّمة في الذاكرة')}</div>
              <div>U: (3751, 32) · V: (3049, 32)</div>
              <div className="mt-1 text-[#F5F5F7]">
                {tr('Fast dot-product inference', 'Inférence rapide par produit scalaire', 'استدلال سريع بالضرب النقطي')}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  )
}
