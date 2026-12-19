import { AccountButtons, Brand } from './PageHeader';

export default function TopBar() {
  return (
    <header className="topbar">
      <Brand />

      <div className="actions push-end">
        <AccountButtons />
      </div>
    </header>
  );
}
