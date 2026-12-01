import { motion, useReducedMotion } from 'framer-motion'
import { ChapterHeader } from '../../components/ChapterHeader'
import { DiagramFrame } from '../../components/DiagramFrame'
import { MetricCard } from '../../components/MetricCard'
import { useOrbitData } from '../../hooks/useOrbitData'
import { useLanguage } from '../../i18n/useLanguage'
import { SlideLayout } from '../../presentation/SlideLayout'

/** Slide 13 — Chronological Train / Test Split (Zero Future Leakage) */
export function Slide13TrainTestSplit() {
  const reduced = useReducedMotion()
  const { summary } = useOrbitData()
  const { tr } = useLanguage()

  const trainTx = summary ? summary.train_transaction_rows.toLocaleString() : '— —'
  const testTx = summary ? summary.test_transaction_rows.toLocaleString() : '— —'
  const cutoff = summary ? summary.split_cutoff_date : tr('LIVE CUTOFF (80%)', 'COUPURE EN DIRECT (80 %)', 'الفاصل الزمني المباشر (80%)')
  const warmUsers = summary ? summary.test_warm_eval_users.toLocaleString() : '— —'
  const coldUsers = summary ? summary.test_cold_start_users.toLocaleString() : '— —'
  const slot = tr('Connect ORBIT backend', 'Connecter le serveur ORBIT', 'شغّل خادم ORBIT')

  return (
    <SlideLayout>
      <div className="col-span-12 flex h-full min-h-0 flex-col gap-[2cqh]">
        <div className="flex items-end justify-between gap-6">
          <ChapterHeader
            eyebrow={tr('CHAPTER 03 · TEMPORAL DISCIPLINE', 'CHAPITRE 03 · DISCIPLINE TEMPORELLE', 'الفصل 03 · الانضباط الزمني')}
            title={
              <>
                {tr('Chronological ', 'Découpage chronologique ', 'التقسيم الزمني ')}
                <span className="text-[#22D3EE]" dir="ltr">80 / 20</span>
                {tr(' Split', '', '')}
              </>
            }
            subtitle={tr(
              'Never shuffle shopping history randomly. Train strictly on earlier months and evaluate on future unseen purchases.',
              'Ne mélangez jamais l’historique d’achat au hasard. Entraînez sur les mois passés et évaluez sur les achats futurs inédits.',
              'لا تخلط سجل المشتريات عشوائيًا أبدًا. درّب على الأشهر السابقة وقيّم على المشتريات المستقبلية الجديدة.',
            )}
            compact
          />

          <div className="flex shrink-0 gap-3">
            <MetricCard
              label={tr('Warm Eval Users', 'Clients actifs évalués', 'العملاء النشطون المُقيَّمون')}
              value={summary ? warmUsers : null}
              note={tr('Have train + unseen test buys', 'Historique + achats futurs', 'لديهم تدريب + مشتريات جديدة')}
              accent="secondary"
              slotLabel={slot}
              compact
            />
            <MetricCard
              label={tr('Cold-Start Test', 'Démarrage à froid', 'عملاء البداية الباردة')}
              value={summary ? coldUsers : null}
              note={tr('Zero training history', 'Aucun historique d’entraînement', 'دون سجل تدريبي سابق')}
              accent="primary"
              slotLabel={slot}
              compact
            />
          </div>
        </div>

        <DiagramFrame
          figure="FIG 03.C"
          title={tr('TEMPORAL PARTITION', 'PARTITION TEMPORELLE', 'التقسيم الزمني')}
          meta={`${tr('CUTOFF', 'COUPURE', 'الفاصل')}: ${cutoff}`}
          caption={tr(
            'Future invoices never leak into training thresholds, product catalogs, or ALS latent vectors.',
            'Aucune facture future ne fuit dans les seuils, les catalogues produits ou les vecteurs latents ALS.',
            'لا تتسرب الفواتير المستقبلية أبدًا إلى عتبات التدريب أو كتالوج المنتجات أو متجهات ALS.',
          )}
          className="min-h-0 flex-1"
          bodyClassName="flex-col items-stretch justify-center gap-4 px-2"
        >
          <div className="flex flex-col gap-2">
            <div className="flex justify-between font-mono text-[clamp(9.5px,0.78cqw,11px)] text-[#858A98]">
              <span>{summary?.date_min ?? '2010-12-01'}</span>
              <span className="text-[#22D3EE]">
                {tr('TEMPORAL CUTOFF', 'COUPURE TEMPORELLE', 'نقطة الفصل الزمني')} · {cutoff}
              </span>
              <span>{summary?.date_max ?? '2011-12-09'}</span>
            </div>

            <div className="flex h-12 overflow-hidden rounded-sm border border-[#252834] bg-[#08090D]">
              <div className="relative flex w-[80%] shrink-0 items-center justify-between overflow-hidden border-r-2 border-[#22D3EE] px-4 font-mono text-[clamp(10px,0.85cqw,12px)]">
                <motion.span
                  initial={reduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  style={{ transformOrigin: 'left center' }}
                  className="pointer-events-none absolute inset-0 bg-[#A78BFA]/20"
                  aria-hidden
                />
                <span className="relative z-10 font-medium text-[#A78BFA]">
                  {tr('TRAINING WINDOW (EARLIER 80%)', 'FENÊTRE D’ENTRAÎNEMENT (80 % PASSÉ)', 'نافذة التدريب (أقدم 80%)')}
                </span>
                <span className="relative z-10 text-[#F5F5F7] tabular-nums">
                  {trainTx} {tr('rows', 'lignes', 'صفًا')}
                </span>
              </div>

              <motion.div
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.35 }}
                className="flex w-[20%] shrink-0 flex-col items-center justify-center bg-[#22D3EE]/12 px-2 font-mono text-[clamp(9px,0.76cqw,11px)]"
              >
                <span className="font-medium text-[#22D3EE]">{tr('FUTURE 20%', 'FUTUR 20 %', 'المستقبل 20%')}</span>
                <span className="text-[#F5F5F7] tabular-nums">{testTx}</span>
              </motion.div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-sm border border-[#A78BFA]/45 bg-[#A78BFA]/8 px-4 py-2.5">
              <div className="font-mono text-[clamp(9px,0.74cqw,10.5px)] tracking-[0.16em] text-[#A78BFA]">
                {tr('ZERO FUTURE LEAKAGE', 'ZÉRO FUITE TEMPORELLE', 'صفر تسرب مستقبلي')}
              </div>
              <p className="mt-1 font-sans text-[clamp(11px,0.9cqw,13px)] text-[#F5F5F7]">
                {tr(
                  'Interaction thresholds (≥5), product descriptions, and ALS factor matrices are computed strictly on the earlier training window.',
                  'Les seuils (≥5), descriptions produits et matrices ALS sont calculés strictement sur la période d’entraînement antérieure.',
                  'تُحسب عتبات التفاعل (≥5) وأوصاف المنتجات ومصفوفات ALS حصريًا من نافذة التدريب السابقة.',
                )}
              </p>
            </div>
            <div className="rounded-sm border border-[#22D3EE]/45 bg-[#22D3EE]/8 px-4 py-2.5">
              <div className="font-mono text-[clamp(9px,0.74cqw,10.5px)] tracking-[0.16em] text-[#22D3EE]">
                {tr('UNSEEN FUTURE DISCOVERY', 'DÉCOUVERTE DE PRODUITS INÉDITS', 'اكتشاف مشتريات مستقبلية جديدة')}
              </div>
              <p className="mt-1 font-sans text-[clamp(11px,0.9cqw,13px)] text-[#F5F5F7]">
                {tr(
                  'Already-purchased products are excluded from recommendations — evaluating true discovery of new products bought in the future window.',
                  'Les produits déjà achetés sont exclus — on évalue la découverte réelle de nouveaux articles achetés dans la période future.',
                  'تُستبعد المنتجات المشتراة مسبقًا من التوصيات لقياس الاكتشاف الحقيقي لمنتجات جديدة مستقبلًا.',
                )}
              </p>
            </div>
          </div>
        </DiagramFrame>
      </div>
    </SlideLayout>
  )
}
