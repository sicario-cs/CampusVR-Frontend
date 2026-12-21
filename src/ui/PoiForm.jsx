import { useState } from 'react';
import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import { savePoi } from '../api';

const CATEGORIES = ['hall', 'classroom', 'lab', 'office', 'facility', 'other'];

// Admin only: form to add a new POI or edit one. The position is set by clicking the floor (see FloorModel).
export default function PoiForm() {
  const { t } = useTranslation();
  const draft = useAppStore((s) => s.draft);
  const updateDraft = useAppStore((s) => s.updateDraft);
  const cancelDraft = useAppStore((s) => s.cancelDraft);
  const [saving, setSaving] = useState(false);

  if (!draft) return null;

  // Props for an input bound to one language of a { en, ar } field
  const textField = (field, lang) => ({
    value: draft[field][lang],
    dir: lang === 'ar' ? 'rtl' : 'ltr',
    onChange: (e) => updateDraft({ [field]: { ...draft[field], [lang]: e.target.value } }),
  });

  const submit = async (e) => {
    e.preventDefault();
    const { floor, loadPois, selectPoi, showToast, logout } = useAppStore.getState();
    setSaving(true);
    try {
      const saved = await savePoi({ ...draft, floor: floor.id });
      cancelDraft();
      await loadPois(floor.id);
      selectPoi(saved._id);
    } catch (err) {
      const expired = err.response?.status === 401;
      if (expired) logout();
      showToast(expired ? t('sessionExpired') : t('actionFailed'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="details form poi-form" onSubmit={submit}>
      <h2>{draft._id ? t('editPlace') : t('addPlace')}</h2>
      <label>
        {t('nameEn')}
        <input required {...textField('name', 'en')} />
      </label>
      <label>
        {t('nameAr')}
        <input required {...textField('name', 'ar')} />
      </label>
      <label>
        {t('category')}
        <select value={draft.category} onChange={(e) => updateDraft({ category: e.target.value })}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {t(`categories.${c}`)}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t('descriptionEn')}
        <textarea rows={2} {...textField('description', 'en')} />
      </label>
      <label>
        {t('descriptionAr')}
        <textarea rows={2} {...textField('description', 'ar')} />
      </label>
      <p className={draft.position ? 'muted' : 'error'}>{draft.position ? t('locationSet') : t('locationMissing')}</p>
      <div className="row">
        <button className="btn btn-primary" disabled={!draft.position || saving}>
          {t('save')}
        </button>
        <button type="button" className="btn" onClick={cancelDraft}>
          {t('cancel')}
        </button>
      </div>
    </form>
  );
}
