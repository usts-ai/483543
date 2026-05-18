export const MOCK_COMPLETENESS = 72;

export const MOCK_MODULES = [
  { id: 'vol', title: 'Volontés testamentaires', pct: 85, tone: 'from-[#5b8a72] to-[#98d4a8]' },
  { id: 'coffre', title: 'Coffre-fort numérique', pct: 64, tone: 'from-[#4a7ab8] to-[#ADD8E6]' },
  { id: 'ref', title: 'Référents et accès', pct: 55, tone: 'from-[#7b68a6] to-[#E6E6FA]' },
  { id: 'sec', title: 'Sécurité et 2FA', pct: 100, tone: 'from-[#2e5a7a] to-[#40E0D0]' },
];

export const MOCK_REFERENTS = [
  { name: 'Claire Martin', role: 'Référente principale', access: 'Accès après validation médicale', niveau: 2 },
  { name: 'Thomas Bernard', role: 'Référent secondaire', access: "Lecture seule jusqu'à déclenchement", niveau: 1 },
  { name: 'Sophie Lemaire', role: 'Notaire associée', access: 'Accès documentaire conditionnel', niveau: 3 },
];

export const MOCK_ACTIVITY = [
  { label: 'Jan', v: 42 },
  { label: 'Fév', v: 58 },
  { label: 'Mar', v: 49 },
  { label: 'Avr', v: 71 },
  { label: 'Mai', v: 65 },
  { label: 'Juin', v: 88 },
];

export const MOCK_SUBSCRIPTION = [
  { label: 'Actifs', value: 1240, color: 'bg-[#66BB6A]' },
  { label: 'Essai', value: 320, color: 'bg-[#FFD700]' },
  { label: 'Suspendu', value: 48, color: 'bg-[#E2725B]' },
];

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2000&q=80';

export const SIDE_IMAGE =
  'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80';

export const DOCS_IMAGE =
  'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1600&q=80';
