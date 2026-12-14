import { Link } from 'react-router';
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

// Navy header of the landing and login pages
export default function PageHeader() {
  return (
    <header className="topbar">
      <Brand />
    </header>
  );
}
