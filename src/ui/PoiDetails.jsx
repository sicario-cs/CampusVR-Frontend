import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import { goToPoi } from '../three/navigation';

// Card with the details of the selected POI
export default function PoiDetails() {
  const { t, loc } = useTranslation();
  const poi = useAppStore((s) => s.pois.find((p) => p._id === s.selectedPoiId));
  const selectPoi = useAppStore((s) => s.selectPoi);
  const setMode = useAppStore((s) => s.setMode);
  const editing = useAppStore((s) => s.draft != null);

  if (!poi || editing) return null;

  const description = loc(poi.description);

  return (
    <section className="details" key={poi._id}>
      <button className="details-close" aria-label={t('close')} onClick={() => selectPoi(null)}>
        ×
      </button>
      <span className="badge">{t(`categories.${poi.category}`)}</span>
      <h2>{loc(poi.name)}</h2>
      {description && <p>{description}</p>}
      <div className="row">
        <button
          className="btn btn-primary"
          onClick={() => {
            setMode('walk');
            goToPoi(poi);
          }}
        >
          {t('goThere')}
        </button>
      </div>
    </section>
  );
}
