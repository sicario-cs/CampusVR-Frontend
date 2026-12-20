import { useProgress } from '@react-three/drei';
import { useAppStore } from '../store';
import { useTranslation } from '../i18n';

// Full screen loader while the 3D model downloads
export function LoadingScreen() {
  const { t } = useTranslation();
  const { progress, active } = useProgress();
  const done = !active && progress === 100;

  return (
    <div className={`loading ${done ? 'loading-done' : ''}`} aria-hidden={done}>
      <div className="loading-box">
        <p>{t('loading')}</p>
        <div className="progress">
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>
        <span className="muted">{Math.round(progress)}%</span>
      </div>
    </div>
  );
}

// Controls help at the bottom of the screen
export function BottomBar() {
  const { t } = useTranslation();
  const mode = useAppStore((s) => s.mode);

  return (
    <div className="bottom">
      <div className="hint">{mode === 'walk' ? t('hintWalk') : t('hintOverview')}</div>
    </div>
  );
}
