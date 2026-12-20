const translations = {
  en: {
    appTitle: 'Campus Explorer',
    university: 'Palestine Polytechnic University',
    floor: 'Floor',
    loading: 'Loading the building',
    walk: 'Walk',
    overview: 'Overview',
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
};

// Usage: const { t, loc } = useTranslation();
//   t('floor')          -> "Floor"
//   loc(floor.name)     -> the English text of a { en, ar } object
export function useTranslation() {
  const dict = translations.en;

  const t = (key) => key.split('.').reduce((obj, part) => obj?.[part], dict) ?? key;
  const loc = (localized) => localized?.en || '';

  return { t, loc };
}
