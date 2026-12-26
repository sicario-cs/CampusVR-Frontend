import { useState } from 'react';
import { Link, Navigate } from 'react-router';
import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import PageHeader from '../ui/PageHeader';

// Log in (mode="login") or create an account (mode="register"). Once logged in, it goes to the tour.
export default function Auth({ mode }) {
  const { t } = useTranslation();
  const user = useAppStore((s) => s.user);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const isRegister = mode === 'register';

  if (user) return <Navigate to="/explore" replace />;

  const submit = async (e) => {
    e.preventDefault();
    const { login, register } = useAppStore.getState();
    setBusy(true);
    setError('');
    try {
      if (isRegister) await register(name, email, password);
      else await login(email, password);
    } catch (err) {
      const status = err.response?.status;
      if (status === 401) setError(t('wrongLogin'));
      else if (status === 409) setError(t('emailTaken'));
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
          <h1>{isRegister ? t('signUp') : t('logIn')}</h1>
          <p className="muted">{t('authIntro')}</p>
          {isRegister && (
            <label>
              {t('name')}
              <input
                required
                maxLength={60}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          )}
          <label>
            {t('email')}
            <input
              type="email"
              dir="ltr"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            {t('password')}
            <input
              type="password"
              dir="ltr"
              required
              minLength={isRegister ? 8 : undefined}
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {isRegister && <small className="muted">{t('passwordHint')}</small>}
          </label>
          {error && <p className="error">{error}</p>}
          <button className="btn btn-primary" disabled={busy}>
            {isRegister ? t('signUp') : t('logIn')}
          </button>
          <p className="muted">
            {isRegister ? t('haveAccount') : t('noAccount')}{' '}
            <Link to={isRegister ? '/login' : '/register'}>{isRegister ? t('logIn') : t('signUp')}</Link>
          </p>
          <Link to="/explore" className="btn">
            {t('continueAsGuest')}
          </Link>
        </form>
      </main>
    </div>
  );
}
