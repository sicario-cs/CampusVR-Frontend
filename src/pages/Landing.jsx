import { useTranslation } from '../i18n';
import PageHeader from '../ui/PageHeader';

export default function Landing() {
  const { t } = useTranslation();

  return (
    <div className="page">
      <PageHeader />

      <section className="hero">
        <h1>{t('heroTitle')}</h1>
        <p>{t('heroText')}</p>
      </section>

      <footer className="footer">{t('university')}</footer>
    </div>
  );
}
