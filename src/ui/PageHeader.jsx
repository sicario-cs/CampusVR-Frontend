import { Link } from 'react-router';
import { useAppStore } from '../store';
import { useTranslation } from '../i18n';

export function Brand() {
  const { t } = useTranslation();
  return (
    <Link to="/" className="brand" title={t('university')}>
      <span className="brand-logo">PPU</span>
      <span className="brand-title">{t('appTitle')}</span>
    </Link>
  );
}

export function LanguageButton() {
  const lang = useAppStore((s) => s.lang);
  const setLang = useAppStore((s) => s.setLang);
  return (
    <button className="btn" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>
      {lang === 'en' ? 'العربية' : 'English'}
    </button>
  );
}

// "Log in / Sign up" for guests, or the user's name and "Log out"
// (logging out inside the tour lands on the login page, because the tour needs a login)
export function AccountButtons() {
  const { t } = useTranslation();
  const user = useAppStore((s) => s.user);
  const logout = useAppStore((s) => s.logout);

  if (!user) {
    return (
      <>
        <Link to="/login" className="btn">
          {t('logIn')}
        </Link>
        <Link to="/register" className="btn btn-primary">
          {t('signUp')}
        </Link>
      </>
    );
  }

  return (
    <>
      <span className="user-name" title={user.email}>
        {user.name}
      </span>
      <button className="btn" onClick={logout}>
        {t('logOut')}
      </button>
    </>
  );
}

// Navy header of the landing and login pages
export default function PageHeader() {
  return (
    <header className="topbar">
      <Brand />
      <div className="actions push-end">
        <AccountButtons />
        <LanguageButton />
      </div>
    </header>
  );
}
