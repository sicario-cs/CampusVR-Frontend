import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import { FLOORS } from '../config';
import { MODES } from '../three/modes';
import { xrStore } from '../three/xrStore';
import { AccountButtons, Brand, LanguageButton } from './PageHeader';

export default function TopBar() {
  const { t, loc } = useTranslation();
  const floor = useAppStore((s) => s.floor);
  const setFloor = useAppStore((s) => s.setFloor);
  const mode = useAppStore((s) => s.mode);
  const setMode = useAppStore((s) => s.setMode);
  const showToast = useAppStore((s) => s.showToast);
  const isAdmin = useAppStore((s) => s.user?.role === 'admin');
  const startAdding = useAppStore((s) => s.startAdding);

  const enterVR = async () => {
    const supported = await navigator.xr?.isSessionSupported('immersive-vr').catch(() => false);
    if (!supported) {
      showToast(t('vrUnsupported'));
      return;
    }
    xrStore.enterVR();
  };

  return (
    <header className="topbar">
      <Brand />

      <select
        className="floor-select"
        aria-label={t('floor')}
        value={floor.id}
        onChange={(e) => setFloor(e.target.value)}
      >
        {FLOORS.map((f) => (
          <option key={f.id} value={f.id}>
            {loc(f.name)}
          </option>
        ))}
      </select>

      <div className="segmented" role="group">
        {Object.values(MODES).map(({ id }) => (
          <button key={id} className={mode === id ? 'active' : ''} onClick={() => setMode(id)}>
            {t(id)}
          </button>
        ))}
      </div>

      <div className="actions">
        {isAdmin && (
          <button className="btn" onClick={startAdding}>
            + {t('addPlace')}
          </button>
        )}
        <button className="btn btn-primary" onClick={enterVR}>
          {t('enterVR')}
        </button>
        <LanguageButton />
        <AccountButtons />
      </div>
    </header>
  );
}
