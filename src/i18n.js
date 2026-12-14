const translations = {
  en: {
    appTitle: 'Campus Explorer',
    university: 'Palestine Polytechnic University',
    // Landing page
    heroTitle: 'Explore Palestine Polytechnic University in 3D',
    heroText: 'Walk through real 3D scans of the campus from your browser, your phone, or a Meta Quest headset.',
  },
};

// Usage: const { t } = useTranslation();
//   t('heroTitle')      -> "Explore Palestine Polytechnic University in 3D"
export function useTranslation() {
  const dict = translations.en;

  const t = (key) => key.split('.').reduce((obj, part) => obj?.[part], dict) ?? key;

  return { t };
}
