import { useProgress } from '@react-three/drei';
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

  return (
    <div className="bottom">
      <div className="hint">{t('hintWalk')}</div>
    </div>
  );
}
