import { useState } from 'react';
import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import { goToPoi } from '../three/navigation';

const isSmallScreen = () => window.matchMedia('(max-width: 720px)').matches;

// List of all POIs on the floor. Clicking one walks the visitor there.
export default function PlacesPanel() {
  const { t, loc } = useTranslation();
  const pois = useAppStore((s) => s.pois);
  const status = useAppStore((s) => s.poisStatus);
  const selectedPoiId = useAppStore((s) => s.selectedPoiId);
  const [open, setOpen] = useState(() => !isSmallScreen());

  const go = (poi) => {
    const { selectPoi, setMode } = useAppStore.getState();
    selectPoi(poi._id);
    setMode('walk');
    goToPoi(poi);
    if (isSmallScreen()) setOpen(false);
  };

  return (
    <aside className="places">
      <button className="places-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
        {t('places')} {status === 'ready' && <span className="count">{pois.length}</span>}
        <span className="chevron">{open ? '▴' : '▾'}</span>
      </button>

      {open && (
        <ul className="places-list">
          {status === 'loading' && <li className="muted">…</li>}
          {status === 'error' && <li className="error">{t('placesError')}</li>}
          {status === 'ready' && pois.length === 0 && <li className="muted">{t('noPlaces')}</li>}
          {pois.map((poi) => (
            <li key={poi._id}>
              <button className={`place ${poi._id === selectedPoiId ? 'selected' : ''}`} onClick={() => go(poi)}>
                <span className="place-name">{loc(poi.name)}</span>
                <span className="place-category">{t(`categories.${poi.category}`)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
