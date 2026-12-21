import { useAppStore } from './store';

const translations = {
  en: {
    appTitle: 'Campus Explorer',
    university: 'Palestine Polytechnic University',
    floor: 'Floor',
    loading: 'Loading the building',
    walk: 'Walk',
    overview: 'Overview',
    enterVR: 'Enter VR',
    vrUnsupported: 'Open this page in the Meta Quest browser to use VR',
    places: 'Places',
    noPlaces: 'No places yet.',
    placesError: "Couldn't load places. Is the API running?",
    goThere: 'Go there',
    close: 'Close',
    hintWalk: 'Drag to look around · Click the floor to move · W A S D to walk (Shift to run)',
    hintOverview: 'Drag to rotate · Scroll to zoom · Click the floor to jump in',
    // Landing page
    heroTitle: 'Explore Palestine Polytechnic University in 3D',
    heroText: 'Walk through real 3D scans of the campus from your browser, your phone, or a Meta Quest headset.',
    startTour: 'Start the tour',
    chooseFloor: 'Choose a floor',
    explore: 'Explore',
    howItWorks: 'Ways to explore',
    walkText: 'Move around as if you were there, with the mouse, the keyboard or touch.',
    overviewText: 'See the whole floor from above and jump to any spot.',
    vr: 'Virtual reality',
    vrText: 'Put on a Meta Quest headset and walk the halls in VR.',
    // Accounts
    logIn: 'Log in',
    signUp: 'Sign up',
    logOut: 'Log out',
    authIntro: 'You need an account to explore the campus in 3D.',
    name: 'Name',
    email: 'Email',
    password: 'Password',
    passwordHint: 'At least 8 characters',
    noAccount: "Don't have an account?",
    haveAccount: 'Already have an account?',
    wrongLogin: 'Wrong email or password.',
    emailTaken: 'This email is already registered.',
    checkFields: 'Check your name, email and password.',
    serverError: 'Something went wrong. Is the API running?',
    categories: {
      hall: 'Hall',
      classroom: 'Classroom',
      lab: 'Lab',
      office: 'Office',
      facility: 'Facility',
      other: 'Place',
    },
  },
  ar: {
    appTitle: 'مستكشف الحرم الجامعي',
    university: 'جامعة بوليتكنك فلسطين',
    floor: 'الطابق',
    loading: 'جاري تحميل المبنى',
    walk: 'تجوّل',
    overview: 'منظر علوي',
    enterVR: 'دخول الواقع الافتراضي',
    vrUnsupported: 'افتح الصفحة من متصفح نظارة Meta Quest لاستخدام الواقع الافتراضي',
    places: 'الأماكن',
    noPlaces: 'لا توجد أماكن بعد.',
    placesError: 'تعذّر تحميل الأماكن. هل الخادم يعمل؟',
    goThere: 'اذهب إلى هناك',
    close: 'إغلاق',
    hintWalk: 'اسحب للنظر حولك · انقر على الأرض للتحرك · W A S D للمشي (Shift للركض)',
    hintOverview: 'اسحب للتدوير · مرّر للتكبير · انقر على الأرض للدخول',
    // Landing page
    heroTitle: 'استكشف جامعة بوليتكنك فلسطين بتقنية ثلاثية الأبعاد',
    heroText: 'تجوّل داخل مسح ثلاثي الأبعاد حقيقي لمباني الجامعة من المتصفح أو الهاتف أو نظارة Meta Quest.',
    startTour: 'ابدأ الجولة',
    chooseFloor: 'اختر طابقاً',
    explore: 'استكشف',
    howItWorks: 'طرق الاستكشاف',
    walkText: 'تحرّك كأنك هناك باستخدام الفأرة أو لوحة المفاتيح أو اللمس.',
    overviewText: 'شاهد الطابق كاملاً من الأعلى وانتقل إلى أي مكان فيه.',
    vr: 'الواقع الافتراضي',
    vrText: 'البس نظارة Meta Quest وتجوّل في الممرات بالواقع الافتراضي.',
    // Accounts
    logIn: 'تسجيل الدخول',
    signUp: 'إنشاء حساب',
    logOut: 'تسجيل الخروج',
    authIntro: 'تحتاج إلى حساب لاستكشاف الحرم الجامعي بتقنية ثلاثية الأبعاد.',
    name: 'الاسم',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    passwordHint: '8 أحرف على الأقل',
    noAccount: 'ليس لديك حساب؟',
    haveAccount: 'لديك حساب بالفعل؟',
    wrongLogin: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
    emailTaken: 'هذا البريد الإلكتروني مسجّل مسبقاً.',
    checkFields: 'تحقّق من الاسم والبريد الإلكتروني وكلمة المرور.',
    serverError: 'حدث خطأ. هل الخادم يعمل؟',
    categories: {
      hall: 'قاعة',
      classroom: 'قاعة دراسية',
      lab: 'مختبر',
      office: 'مكتب',
      facility: 'مرفق',
      other: 'مكان',
    },
  },
};

// Usage: const { t, loc, lang } = useTranslation();
//   t('walk')           -> "Walk" / "تجوّل"
//   loc(poi.name)       -> the right language from a { en, ar } object coming from the API
export function useTranslation() {
  const lang = useAppStore((s) => s.lang);
  const dict = translations[lang];

  const t = (key) => key.split('.').reduce((obj, part) => obj?.[part], dict) ?? key;
  const loc = (localized) => localized?.[lang] || localized?.en || '';

  return { t, loc, lang };
}
