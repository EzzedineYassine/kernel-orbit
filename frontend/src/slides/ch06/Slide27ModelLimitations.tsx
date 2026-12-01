import { motion, useReducedMotion } from 'framer-motion'
import { ChapterHeader } from '../../components/ChapterHeader'
import { useLanguage } from '../../i18n/useLanguage'
import { SlideLayout } from '../../presentation/SlideLayout'

/** Slide 27 — Limitations of Collaborative Filtering */
export function Slide27ModelLimitations() {
  const reduced = useReducedMotion()
  const { tr } = useLanguage()

  const limitations = [
    {
      code: '01',
      title: tr('Cold-Start Problem', 'Problème de démarrage à froid', 'مشكلة البداية الباردة'),
      tag: tr('NEW USERS & SKUS', 'NOUVEAUX CLIENTS', 'عملاء ومنتجات جديدة'),
      desc: tr(
        'Brand-new customers or newly launched gift items have zero interactions — requiring popularity or content-based fallbacks.',
        'Les nouveaux clients ou produits n’ont aucune interaction — il faut des solutions de repli (popularité ou contenu).',
        'العملاء أو المنتجات الجديدة تمامًا لا تملك تفاعلات سابقة — وتتطلب بدائل تعتمد على الشعبية أو المحتوى.',
      ),
      accent: '#22D3EE',
    },
    {
      code: '02',
      title: tr('Extreme Interaction Sparsity', 'Creusité extrême des interactions', 'التناثر الشديد في التفاعلات'),
      tag: tr('98.1% EMPTY', '98,1 % VIDE', '98.1% فارغة'),
      desc: tr(
        'Rarely purchased niche products provide weak collaborative signal, limiting embedding accuracy on sparse tails.',
        'Les articles de niche rarement achetés offrent peu de signal collaboratif, limitant la précision sur la longue traîne.',
        'المنتجات النادرة تعطي إشارات تعاونية ضعيفة مما يحدّ من دقة التمثيلات في الأطراف المتناثرة.',
      ),
      accent: '#A78BFA',
    },
    {
      code: '03',
      title: tr('Popularity Bias', 'Biais de popularité', 'انحياز الشعبية'),
      tag: tr('EXPOSURE SKEW', 'BIAIS D’EXPOSITION', 'تفاوت الظهور'),
      desc: tr(
        'Bestsellers accumulate far more positive observations, risking self-reinforcing exposure unless regularly audited.',
        'Les best-sellers accumulent beaucoup plus d’observations positives, risquant un effet boule de neige sans suivi.',
        'تجمع المنتجات الرائجة مشاهدات إيجابية أكبر بكثير، ما قد يعزّز ظهورها تلقائيًا دون تدقيق مستمر.',
      ),
      accent: '#22D3EE',
    },
    {
      code: '04',
      title: tr('Opaque Latent Factors', 'Facteurs latents opaques', 'غموض العوامل الكامنة'),
      tag: tr('EXPLAINABILITY', 'EXPLICABILITÉ', 'قابلية التفسير'),
      desc: tr(
        'Learned dimensions are continuous math vectors, not human-readable rules — explaining “why” takes extra care.',
        'Les dimensions apprises sont des vecteurs continus, pas des règles lisibles — expliquer le « pourquoi » exige du soin.',
        'الأبعاد المتعلَّمة متجهات رياضية متصلة لا قواعد نصية — لذا يتطلب تفسير «لماذا» عناية إضافية.',
      ),
      accent: '#A78BFA',
    },
    {
      code: '05',
      title: tr('Shifting Human Preferences', 'Évolution des préférences', 'تغيّر تفضيلات العملاء'),
      tag: tr('NON-STATIONARY', 'NON STATIONNAIRE', 'غير ثابت زمنيًا'),
      desc: tr(
        'Historical gift purchases (e.g., seasonal holidays or one-off occasions) do not guarantee future customer intent.',
        'Les achats passés (fêtes saisonnières ou cadeaux ponctuels) ne garantissent pas l’intention future du client.',
        'المشتريات التاريخية (مثل المواسم أو الهدايا العابرة) لا تضمن بالضرورة نية العميل المستقبلية.',
      ),
      accent: '#F5F5F7',
    },
  ]

  return (
    <SlideLayout>
      <div className="col-span-12 flex h-full min-h-0 flex-col gap-[1.8cqh]">
        <ChapterHeader
          eyebrow={tr('CHAPTER 06 · REAL-WORLD BOUNDARIES', 'CHAPITRE 06 · LIMITES RÉELLES', 'الفصل 06 · حدود العالم الواقعي')}
          title={
            <>
              {tr('Limitations of ', 'Limites du ', 'حدود ')}
              <span className="text-[#A78BFA]">{tr('Collaborative Filtering', 'Filtrage Collaboratif', 'التصفية التعاونية')}</span>
            </>
          }
          subtitle={tr(
            'Matrix factorization is powerful — yet honest deployment requires designing explicitly around its five structural failure modes.',
            'La factorisation matricielle est puissante — mais un déploiement honnête doit anticiper ses cinq limites structurelles.',
            'التحليل المصفوفي قوي جدًا — لكن النشر المسؤول يتطلب التصميم الواعي حول حدوده الخمسة البنيوية.',
          )}
          compact
        />

        <div className="grid min-h-0 flex-1 grid-rows-5 gap-[1cqh]">
          {limitations.map((item, idx) => (
            <motion.div
              key={item.code}
              initial={reduced ? false : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.08 + idx * 0.06 }}
              className="relative flex min-h-0 items-center justify-between gap-4 rounded-sm border border-[#252834] bg-[#11131A]/90 px-4"
            >
              <span
                className="absolute top-0 bottom-0 start-0 w-[2px]"
                style={{ backgroundColor: item.accent }}
                aria-hidden
              />
              <div className="flex min-w-0 items-baseline gap-3.5">
                <span
                  className="shrink-0 font-mono text-[clamp(11px,0.95cqw,14px)] font-semibold"
                  style={{ color: item.accent }}
                >
                  {item.code}
                </span>
                <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <span className="font-display text-[clamp(13px,1.15cqw,16.5px)] font-semibold text-[#F5F5F7]">
                    {item.title}
                  </span>
                  <span className="font-sans text-[clamp(10.5px,0.88cqw,12.5px)] text-[#858A98]">
                    {item.desc}
                  </span>
                </div>
              </div>
              <span
                className="shrink-0 rounded-sm border border-[#252834] bg-[#08090D] px-2.5 py-0.5 font-mono text-[clamp(8.5px,0.7cqw,10px)] tracking-[0.14em]"
                style={{ color: item.accent }}
              >
                {item.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  )
}
