import type { Localized } from './types'

export const SOMMAIRE_TEXT = {
  eyebrow: {
    en: 'PROJECT DOSSIER & TABLE OF CONTENTS',
    fr: 'SOMMAIRE & PRÉSENTATION DU PROJET',
    ar: 'الفهرس والتعريف بالمشروع والنموذج',
  },
  pageTitle: {
    en: 'KERNEL / ORBIT — Sommaire & About',
    fr: 'KERNEL / ORBIT — Sommaire & À propos',
    ar: 'KERNEL / ORBIT — الفهرس وحول المشروع',
  },
  backBtn: {
    en: 'Back to Presentation',
    fr: 'Retour à la présentation',
    ar: 'العودة إلى العرض',
  },
  launchLabBtn: {
    en: 'Jump to Live Lab (Slide 22)',
    fr: 'Ouvrir le Laboratoire (Slide 22)',
    ar: 'الانتقال للمختبر المباشر (شريحة 22)',
  },
  startDeckBtn: {
    en: 'Start from Slide 01',
    fr: 'Commencer à la Slide 01',
    ar: 'البدء من الشريحة 01',
  },
  aboutSectionTitle: {
    en: 'About the Project',
    fr: 'À propos du projet',
    ar: 'حول المشروع',
  },
  aboutLead: {
    en: 'KERNEL / ORBIT ("Inside the Recommendation Model") is an interactive scientific presentation and live Machine Learning laboratory explaining how modern e-commerce platforms discover what each customer will want next.',
    fr: 'KERNEL / ORBIT (« Au cœur du modèle de recommandation ») est une présentation scientifique interactive et un laboratoire d’apprentissage automatique en direct expliquant comment les plateformes e-commerce prédisent ce que chaque client voudra acheter ensuite.',
    ar: 'مشروع KERNEL / ORBIT («في قلب نموذج التوصية») هو عرض علمي تفاعلي ومختبر حيّ لتعلّم الآلة يوضح كيف تتنبأ منصات التجارة الإلكترونية بالمنتجات التي سيرغب فيها كل عميل لاحقًا.',
  },
  aboutProblem: {
    en: 'Trained on the official UCI Online Retail dataset (541,909 historical UK gift-store transactions cleaned into 3,751 active customers × 3,049 products), ORBIT replaces manual merchandising rules with personalized collaborative discovery.',
    fr: 'Entraîné sur le jeu de données officiel UCI Online Retail (541 909 transactions historiques nettoyées en 3 751 clients actifs × 3 049 produits), ORBIT remplace les règles manuelles par une découverte collaborative personnalisée.',
    ar: 'تم تدريب ORBIT على مجموعة البيانات الرسمية UCI Online Retail (541,909 معاملة تاريخية نُظّفت إلى 3,751 عميلًا نشطًا × 3,049 منتجًا) ليستبدل القواعد اليدوية باكتشاف تعاوني مخصّص لكل عميل.',
  },
  modelSectionTitle: {
    en: 'The Model & What It Does',
    fr: 'Nom du Modèle & Fonctionnement',
    ar: 'اسم النموذج وماذا يفعل',
  },
  modelNameLabel: {
    en: 'MODEL NAME',
    fr: 'NOM DU MODÈLE',
    ar: 'اسم النموذج',
  },
  modelNameValue: {
    en: 'Implicit Matrix Factorization — Alternating Least Squares (ALS)',
    fr: 'Factorisation Matricielle Implicite — Moindres Carrés Alternés (ALS)',
    ar: 'التحليل المصفوفي الضمني — المربعات الصغرى المتناوبة (ALS)',
  },
  modelMeta: {
    en: 'Collaborative Filtering · Hu, Koren & Volinsky (2008) · implicit.als.AlternatingLeastSquares',
    fr: 'Filtrage collaboratif · Hu, Koren & Volinsky (2008) · implicit.als.AlternatingLeastSquares',
    ar: 'التصفية التعاونية · Hu, Koren & Volinsky (2008) · implicit.als.AlternatingLeastSquares',
  },
  whatItDoesLabel: {
    en: 'WHAT THE MODEL DOES',
    fr: 'CE QUE FAIT LE MODÈLE',
    ar: 'ما الذي يقوم به النموذج',
  },
  modelSteps: [
    {
      num: '01',
      title: {
        en: 'Builds an Implicit Confidence Matrix R',
        fr: 'Construit la matrice de confiance implicite R',
        ar: 'يبني مصفوفة الثقة الضمنية R',
      },
      desc: {
        en: 'Converts real repeat purchase invoices into log-damped interaction strength r = ln(1 + purchases) and confidence C = 1 + α·r (98.07% sparse, no synthetic star ratings).',
        fr: 'Convertit les factures d’achats répétés en intensité logarithmique r = ln(1 + achats) et confiance C = 1 + α·r (98,07 % creuse, sans notes artificielles).',
        ar: 'يحوّل فواتير الشراء المتكررة إلى قوة تفاعل لوغاريتمية r = ln(1 + purchases) ومستوى ثقة C = 1 + α·r (بنسبة تناثر 98.07% ودون تقييمات مصطنعة).',
      },
    },
    {
      num: '02',
      title: {
        en: 'Learns Latent Customer & Product Factors (R ≈ U × Vᵀ)',
        fr: 'Apprend les facteurs latents clients & produits (R ≈ U × Vᵀ)',
        ar: 'يتعلّم العوامل الكامنة للعملاء والمنتجات (R ≈ U × Vᵀ)',
      },
      desc: {
        en: 'Alternates closed-form L₂-regularized ridge solves (k = 32 factors, 20 iterations, λ = 0.1, α = 15) to place shoppers and products into a shared taste vector space.',
        fr: 'Alterne des résolutions Ridge régularisées L₂ (k = 32 facteurs, 20 itérations, λ = 0,1, α = 15) pour projeter clients et produits dans un espace de goûts partagé.',
        ar: 'يتناوب في حل معادلات الانحدار المنتظم L₂ (بـ k = 32 عاملًا و20 تكرارًا وλ = 0.1 وα = 15) لتمثيل العملاء والمنتجات في فضاء متجهي مشترك للذوق.',
      },
    },
    {
      num: '03',
      title: {
        en: 'Generates Personalized Top-N Recommendations',
        fr: 'Génère des recommandations Top-N personnalisées',
        ar: 'يولّد توصيات Top-N مخصّصة لكل عميل',
      },
      desc: {
        en: 'Scores every unseen catalog SKU via dot product uᵤᵀ · vᵢ, masks already-bought items, and ranks personalized discoveries in under 1 ms — also powering item-to-item similarity.',
        fr: 'Calcule le produit scalaire uᵤᵀ · vᵢ sur tout le catalogue non acheté, masque les articles déjà acquis et classe les découvertes en moins d’1 ms (avec similarité produit).',
        ar: 'يحسب درجة التوافق عبر الضرب النقطي uᵤᵀ · vᵢ للمنتجات غير المشتراة، ويستبعد ما اشتراه العميل سابقًا، ويرتّب الاكتشافات الشخصية في أقل من 1 ملّي ثانية.',
      },
    },
  ] as readonly { num: string; title: Localized; desc: Localized }[],
  metricsTitle: {
    en: 'Verified Chronological Holdout Performance (@10)',
    fr: 'Performances vérifiées sur test chronologique (@10)',
    ar: 'الأداء المُتحقّق منه على الاختبار الزمني (@10)',
  },
  metricsLiveTag: { en: 'LIVE API', fr: 'API EN DIRECT', ar: 'بيانات مباشرة' },
  metricsVerifiedTag: { en: 'VERIFIED HOLDOUT', fr: 'TEST VÉRIFIÉ', ar: 'نتائج مُحقّقة' },
  metricLabels: {
    precision: { en: 'Precision@10', fr: 'Précision@10', ar: 'الدقة @10' },
    ndcg: { en: 'NDCG@10', fr: 'NDCG@10', ar: 'NDCG@10' },
    coverage: { en: 'Catalog Coverage', fr: 'Couverture catalogue', ar: 'تغطية الكتالوج' },
    vsPop: { en: 'vs Popularity', fr: 'vs Popularité', ar: 'مقابل الشعبية' },
  },
  sommaireTitle: {
    en: 'Sommaire — Full Presentation Plan',
    fr: 'Sommaire — Plan complet de la présentation',
    ar: 'الفهرس — الخطة الكاملة للعرض التقديمي',
  },
  sommaireSubtitle: {
    en: '7 Chapters · 30 Interactive Slides — click any chapter or slide to jump directly.',
    fr: '7 Chapitres · 30 Diapositives interactives — cliquez sur un chapitre ou une diapositive pour y accéder.',
    ar: '7 فصول · 30 شريحة تفاعلية — انقر على أي فصل أو شريحة للانتقال إليها مباشرةً.',
  },
  slidesWord: { en: 'Slides', fr: 'Slides', ar: 'الشرائح' },
  currentBadge: { en: 'CURRENT', fr: 'ACTUELLE', ar: 'الحالية' },
  techStackLabel: {
    en: 'ARCHITECTURE STACK',
    fr: 'ARCHITECTURE TECHNIQUE',
    ar: 'البنية التقنية',
  },
} as const
