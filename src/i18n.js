const translations = {
  en: {
    appTitle: 'Campus Explorer',
    university: 'Palestine Polytechnic University',
    // Landing page
    heroTitle: 'Explore Palestine Polytechnic University in 3D',
    heroText: 'Walk through real 3D scans of the campus from your browser, your phone, or a Meta Quest headset.',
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
  },
};

// Usage: const { t } = useTranslation();
//   t('heroTitle')      -> "Explore Palestine Polytechnic University in 3D"
export function useTranslation() {
  const dict = translations.en;

  const t = (key) => key.split('.').reduce((obj, part) => obj?.[part], dict) ?? key;

  return { t };
}
