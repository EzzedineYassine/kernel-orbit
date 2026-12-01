import type { ChapterId } from '../types/presentation'
import type { Language, Localized } from './types'

export const CHAPTER_TEXT: Record<ChapterId, { title: Localized; subtitle: Localized }> = {
  ch01: {
    title: { en: 'The Awakening', fr: 'L’Éveil', ar: 'الاستيقاظ' },
    subtitle: {
      en: 'Why machines that learn matter',
      fr: 'Pourquoi les machines capables d’apprendre comptent',
      ar: 'لماذا تُحدث الآلات المتعلّمة فرقًا',
    },
  },
  ch02: {
    title: { en: 'Understanding the Model', fr: 'Comprendre le Modèle', ar: 'فهم النموذج' },
    subtitle: {
      en: 'Scoring functions and implicit retail data',
      fr: 'Fonctions de score et données d’achat implicites',
      ar: 'دوال التقييم وبيانات الشراء الضمنية',
    },
  },
  ch03: {
    title: { en: 'How Learning Happens', fr: 'Comment l’Apprentissage Opère', ar: 'كيف يحدث التعلّم' },
    subtitle: {
      en: 'Cleaning, time splits, and sparse matrices',
      fr: 'Nettoyage, découpage temporel et matrices creuses',
      ar: 'التنظيف والتقسيم الزمني والمصفوفات المتناثرة',
    },
  },
  ch04: {
    title: { en: 'Meet Matrix Factorization', fr: 'Factorisation Matricielle', ar: 'التحليل المصفوفي (ALS)' },
    subtitle: {
      en: 'Collaborative filtering via Implicit ALS',
      fr: 'Filtrage collaboratif par ALS implicite',
      ar: 'التصفية التعاونية عبر ALS الضمني',
    },
  },
  ch05: {
    title: { en: 'The ORBIT Laboratory', fr: 'Le Laboratoire ORBIT', ar: 'مختبر ORBIT' },
    subtitle: {
      en: 'Explore live ALS recommendations',
      fr: 'Explorer les recommandations ALS en direct',
      ar: 'استكشاف توصيات ALS مباشرةً',
    },
  },
  ch06: {
    title: { en: 'Evaluation', fr: 'Évaluation', ar: 'التقييم' },
    subtitle: {
      en: 'Chronological ranking vs. popularity baseline',
      fr: 'Classement chronologique vs. référence de popularité',
      ar: 'الترتيب الزمني مقابل معيار الشعبية',
    },
  },
  ch07: {
    title: { en: 'Beyond the Algorithm', fr: 'Au-delà de l’Algorithme', ar: 'ما وراء الخوارزمية' },
    subtitle: {
      en: 'Applications, limits, and takeaways',
      fr: 'Applications, limites et enseignements clés',
      ar: 'التطبيقات والحدود والخلاصات',
    },
  },
}

export const SLIDE_TITLES: Record<string, Localized> = {
  s01: { en: 'Machines Can Learn', fr: 'Les machines peuvent apprendre', ar: 'الآلات قادرة على التعلّم' },
  s02: { en: 'The Central Question', fr: 'La question centrale', ar: 'السؤال المركزي' },
  s03: { en: 'Artificial Intelligence', fr: 'L’Intelligence Artificielle', ar: 'الذكاء الاصطناعي' },
  s04: { en: 'Machine Learning', fr: 'L’Apprentissage Automatique', ar: 'تعلّم الآلة' },
  s05: { en: 'Traditional Programming vs. ML', fr: 'Programmation classique vs. ML', ar: 'البرمجة التقليدية مقابل تعلّم الآلة' },
  s06: { en: 'What Is a Recommendation Model?', fr: 'Qu’est-ce qu’un modèle de recommandation ?', ar: 'ما هو نموذج التوصية؟' },
  s07: { en: 'Algorithm vs. Model', fr: 'Algorithme vs. Modèle', ar: 'الخوارزمية مقابل النموذج' },
  s08: { en: 'UCI Online Retail Dataset', fr: 'Jeu de données UCI Online Retail', ar: 'مجموعة بيانات UCI Online Retail' },
  s09: { en: 'Learning Paradigms', fr: 'Paradigmes d’apprentissage', ar: 'أنماط التعلّم الآلي' },
  s10: { en: 'Explicit vs. Implicit Feedback', fr: 'Retours explicites vs. implicites', ar: 'التقييمات الصريحة مقابل الشراء الضمني' },
  s11: { en: 'The Recommendation Lifecycle', fr: 'Le cycle de vie de la recommandation', ar: 'دورة حياة نظام التوصية' },
  s12: { en: 'Cleaning & Confidence Scaling', fr: 'Nettoyage et pondération de confiance', ar: 'التنظيف ومقياس الثقة الضمنية' },
  s13: { en: 'Chronological 80 / 20 Split', fr: 'Découpage chronologique 80 / 20', ar: 'التقسيم الزمني 80 / 20' },
  s14: { en: 'Generalization & Regularization', fr: 'Généralisation et régularisation', ar: 'التعميم والتنظيم (Regularization)' },
  s15: { en: 'Sparse Matrix to Dense Factors', fr: 'De la matrice creuse aux facteurs denses', ar: 'من المصفوفة المتناثرة إلى العوامل الكثيفة' },
  s16: { en: 'Meet Collaborative Filtering', fr: 'Découvrir le filtrage collaboratif', ar: 'تعرّف على التصفية التعاونية' },
  s17: { en: 'Customer–Product Matrix R', fr: 'Matrice Clients–Produits R', ar: 'مصفوفة العملاء والمنتجات R' },
  s18: { en: 'Mathematics of Matrix Factorization', fr: 'Mathématiques de la factorisation matricielle', ar: 'رياضيات التحليل المصفوفي' },
  s19: { en: 'Discovering Latent Factors', fr: 'Découvrir les facteurs latents', ar: 'اكتشاف العوامل الكامنة' },
  s20: { en: 'How Alternating Least Squares Works', fr: 'Comment fonctionne ALS', ar: 'كيف تعمل خوارزمية ALS' },
  s21: { en: 'From Factors to Recommendations', fr: 'Des facteurs aux recommandations', ar: 'من العوامل إلى التوصيات' },
  s22: { en: 'The ORBIT Laboratory', fr: 'Le Laboratoire ORBIT', ar: 'مختبر ORBIT التفاعلي' },
  s23: { en: 'Evaluating Recommendations', fr: 'Évaluer les recommandations', ar: 'تقييم التوصيات' },
  s24: { en: 'Precision, Recall, MAP & NDCG', fr: 'Precision, Recall, MAP & NDCG', ar: 'دقة واسترجاع وMAP وNDCG' },
  s25: { en: 'Catalog Coverage & Popularity Bias', fr: 'Couverture catalogue et biais de popularité', ar: 'تغطية الكتالوج وانحياز الشعبية' },
  s26: { en: 'ALS vs. Popularity Holdout', fr: 'ALS vs. Popularité (test temporel)', ar: 'مقارنة ALS بمعيار الشعبية' },
  s27: { en: 'Collaborative Filtering Limitations', fr: 'Limites du filtrage collaboratif', ar: 'حدود التصفية التعاونية' },
  s28: { en: 'Real-World Applications', fr: 'Applications concrètes', ar: 'تطبيقات واقعية' },
  s29: { en: 'What We Learned', fr: 'Ce que nous avons appris', ar: 'ما الذي تعلّمناه' },
  s30: { en: 'Beyond the Algorithm', fr: 'Au-delà de l’algorithme', ar: 'ما وراء الخوارزمية' },
}

export const HUD_TEXT = {
  tagline: {
    en: 'INSIDE THE RECOMMENDATION MODEL',
    fr: 'AU CŒUR DU MODÈLE DE RECOMMANDATION',
    ar: 'في قلب نموذج التوصية',
  },
  chapterPrefix: {
    en: 'Chapter',
    fr: 'Chapitre',
    ar: 'الفصل',
  },
  sommaireBtn: {
    en: 'Summary & About',
    fr: 'Sommaire & Projet',
    ar: 'الفهرس والمشروع',
  },
  sommaireTitle: {
    en: 'Open Table of Contents & Project Brief',
    fr: 'Ouvrir le sommaire et la présentation du projet',
    ar: 'فتح الفهرس والتعريف بالمشروع والنموذج',
  },
  prevSlide: { en: 'Previous slide', fr: 'Diapositive précédente', ar: 'الشريحة السابقة' },
  nextSlide: { en: 'Next slide', fr: 'Diapositive suivante', ar: 'الشريحة التالية' },
  openOverview: { en: 'Open slide overview', fr: 'Ouvrir la vue globale', ar: 'فتح نظرة عامة على الشرائح' },
  closeOverview: { en: 'Close slide overview', fr: 'Fermer la vue globale', ar: 'إغلاق النظرة العامة' },
  enterFullscreen: { en: 'Enter fullscreen', fr: 'Plein écran', ar: 'ملء الشاشة' },
  exitFullscreen: { en: 'Exit fullscreen (Esc)', fr: 'Quitter le plein écran (Échap)', ar: 'إنهاء ملء الشاشة (Esc)' },
  fullscreenUnsupported: {
    en: 'Fullscreen not supported in this browser',
    fr: 'Plein écran non pris en charge',
    ar: 'وضع ملء الشاشة غير مدعوم',
  },
  overviewHeading: { en: 'OVERVIEW', fr: 'VUE GLOBALE', ar: 'النظرة العامة' },
  overviewMeta: {
    en: (slidesCount: number, chaptersCount: number) =>
      `${String(slidesCount).padStart(2, '0')} SLIDES · ${String(chaptersCount).padStart(2, '0')} CHAPTERS`,
    fr: (slidesCount: number, chaptersCount: number) =>
      `${String(slidesCount).padStart(2, '0')} DIAPOSITIVES · ${String(chaptersCount).padStart(2, '0')} CHAPITRES`,
    ar: (slidesCount: number, chaptersCount: number) => `${slidesCount} شريحة · ${chaptersCount} فصول`,
  },
  chShort: { en: 'CH', fr: 'CH', ar: 'فصل' },
  labTag: { en: 'LAB', fr: 'LABO', ar: 'مختبر' },
  langSwitcherLabel: { en: 'Switch language', fr: 'Changer la langue', ar: 'تغيير اللغة' },
} as const

export function getSlideTitle(id: string, fallback: string, lang: Language): string {
  return SLIDE_TITLES[id]?.[lang] ?? fallback
}

export function getChapterTitle(id: ChapterId, lang: Language): string {
  return CHAPTER_TEXT[id].title[lang]
}

export function getChapterSubtitle(id: ChapterId, lang: Language): string {
  return CHAPTER_TEXT[id].subtitle[lang]
}
