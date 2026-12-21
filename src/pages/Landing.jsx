import { useNavigate } from 'react-router';
import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import { FLOORS } from '../config';
import PageHeader from '../ui/PageHeader';

export default function Landing() {
  const { t, loc } = useTranslation();
  const floor = useAppStore((s) => s.floor);
  const setFloor = useAppStore((s) => s.setFloor);
  const navigate = useNavigate();

  const explore = (floorId) => {
    setFloor(floorId);
    navigate('/explore');
  };

  return (
    <div className="page">
      <PageHeader />

      <section className="hero">
        <h1>{t('heroTitle')}</h1>
        <p>{t('heroText')}</p>
        <button className="btn btn-primary btn-large" onClick={() => explore(floor.id)}>
          {t('startTour')}
        </button>
      </section>

      <section className="section">
        <h2>{t('chooseFloor')}</h2>
        <div className="cards">
          {FLOORS.map((f) => (
            <div className="card" key={f.id}>
              <h3>{loc(f.name)}</h3>
              <button className="btn btn-primary" onClick={() => explore(f.id)}>
                {t('explore')}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{t('howItWorks')}</h2>
        <div className="cards">
          <div className="card">
            <h3>{t('walk')}</h3>
            <p>{t('walkText')}</p>
          </div>
          <div className="card">
            <h3>{t('overview')}</h3>
            <p>{t('overviewText')}</p>
          </div>
          <div className="card">
            <h3>{t('vr')}</h3>
            <p>{t('vrText')}</p>
          </div>
        </div>
      </section>

      <footer className="footer">{t('university')}</footer>
    </div>
  );
}
