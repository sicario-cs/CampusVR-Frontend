import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { useAppStore } from './store';
import Landing from './pages/Landing';
import Auth from './pages/Auth';

// The 3D part is downloaded only when it's opened, so the landing page loads fast
const Explorer = lazy(() => import('./pages/Explorer'));

export default function App() {
  const loggedIn = useAppStore((s) => s.user != null);

  return (
    <BrowserRouter>
      <Suspense fallback={<div className="loading" />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          {/* The tour needs a login */}
          <Route path="/explore" element={loggedIn ? <Explorer /> : <Navigate to="/login" replace />} />
          <Route path="/login" element={<Auth mode="login" key="login" />} />
          <Route path="/register" element={<Auth mode="register" key="register" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
