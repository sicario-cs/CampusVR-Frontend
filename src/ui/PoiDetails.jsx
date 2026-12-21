import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import { deletePoi } from '../api';
import { goToPoi } from '../three/navigation';

// Card with the details of the selected POI (plus edit / delete for admins)
export default function PoiDetails() {
  const { t, loc } = useTranslation();
  const poi = useAppStore((s) => s.pois.find((p) => p._id === s.selectedPoiId));
  const selectPoi = useAppStore((s) => s.selectPoi);
  const setMode = useAppStore((s) => s.setMode);
  const isAdmin = useAppStore((s) => s.user?.role === 'admin');
  const editing = useAppStore((s) => s.draft != null);
  const startEditing = useAppStore((s) => s.startEditing);

  if (!poi || editing) return null;

  const description = loc(poi.description);

  const remove = async () => {
    if (!window.confirm(t('deleteConfirm'))) return;
    const { floor, loadPois, showToast, logout } = useAppStore.getState();
    try {
      await deletePoi(poi._id);
      selectPoi(null);
      loadPois(floor.id);
    } catch (err) {
      const expired = err.response?.status === 401;
      if (expired) logout();
      showToast(expired ? t('sessionExpired') : t('actionFailed'));
    }
  };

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
        {isAdmin && (
          <>
            <button className="btn" onClick={() => startEditing(poi)}>
              {t('edit')}
            </button>
            <button className="btn btn-danger" onClick={remove}>
              {t('delete')}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
