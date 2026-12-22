import { useEffect } from 'react';
import { useProgress } from '@react-three/drei';
import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import { MODES } from '../three/modes';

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

// Controls help + temporary messages at the bottom of the screen
export function BottomBar() {
  const { t } = useTranslation();
  const mode = MODES[useAppStore((s) => s.mode)];
  const editing = useAppStore((s) => s.draft != null);
  const toast = useAppStore((s) => s.toast);
  const hideToast = useAppStore((s) => s.hideToast);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(hideToast, 5000);
    return () => clearTimeout(timer);
  }, [toast, hideToast]);

  return (
    <div className="bottom">
      {toast && (
        <div className="toast" role="status" key={toast.id}>
          {toast.message}
        </div>
      )}
      <div className="hint">{t(editing ? 'hintPlace' : mode.hint)}</div>
    </div>
  );
}
