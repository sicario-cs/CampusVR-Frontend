import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import { FLOORS } from '../config';
import { AccountButtons, Brand } from './PageHeader';

export default function TopBar() {
  const { t, loc } = useTranslation();
  const floor = useAppStore((s) => s.floor);
  const setFloor = useAppStore((s) => s.setFloor);

  return (
    <header className="topbar">
      <Brand />

      <select className="floor-select" aria-label={t('floor')} value={floor.id} onChange={(e) => setFloor(e.target.value)}>
        {FLOORS.map((f) => (
          <option key={f.id} value={f.id}>
            {loc(f.name)}
          </option>
        ))}
      </select>

      <div className="actions push-end">
        <AccountButtons />
      </div>
    </header>
  );
}
