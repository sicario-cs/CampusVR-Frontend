import { useNavigate } from 'react-router';
import { useTranslation } from '../i18n';
import PageHeader from '../ui/PageHeader';

export default function Landing() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="page">
      <PageHeader />

      <section className="hero">
        <h1>{t('heroTitle')}</h1>
        <p>{t('heroText')}</p>
        <button className="btn btn-primary btn-large" onClick={() => navigate('/explore')}>
          {t('startTour')}
        </button>
      </section>

      <section className="section">
        <h2>{t('howItWorks')}</h2>
        <div className="cards">
          <div className="card">
            <h3>{t('walk')}</h3>
            <p>{t('walkText')}</p>
          </div>
        </div>
      </section>

      <footer className="footer">{t('university')}</footer>
    </div>
  );
}
