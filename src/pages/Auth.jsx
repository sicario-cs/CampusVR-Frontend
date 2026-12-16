import { useState } from 'react';
import { Navigate } from 'react-router';
import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import PageHeader from '../ui/PageHeader';

// Create an account. Once signed up, it goes back to the home page.
export default function Auth() {
  const { t } = useTranslation();
  const user = useAppStore((s) => s.user);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const submit = async (e) => {
    e.preventDefault();
    const { register } = useAppStore.getState();
    setBusy(true);
    setError('');
    try {
      await register(name, email, password);
    } catch (err) {
      const status = err.response?.status;
      if (status === 409) setError(t('emailTaken'));
      else if (status === 400) setError(t('checkFields'));
      else setError(t('serverError'));
      setBusy(false);
    }
  };

  return (
    <div className="page">
      <PageHeader />
      <main className="login">
        <form className="card form" onSubmit={submit}>
          <h1>{t('signUp')}</h1>
          <p className="muted">{t('authIntro')}</p>
          <label>
            {t('name')}
            <input required maxLength={60} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>
            {t('email')}
            <input type="email" dir="ltr" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            {t('password')}
            <input
              type="password"
              dir="ltr"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <small className="muted">{t('passwordHint')}</small>
          </label>
          {error && <p className="error">{error}</p>}
          <button className="btn btn-primary" disabled={busy}>
            {t('signUp')}
          </button>
        </form>
      </main>
    </div>
  );
}
