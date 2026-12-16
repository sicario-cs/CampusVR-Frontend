import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import Landing from './pages/Landing';
import Auth from './pages/Auth';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Auth mode="login" key="login" />} />
        <Route path="/register" element={<Auth mode="register" key="register" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
