import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function Badge({ tone = 'muted', children }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

export function PageHead({ title, desc, children }) {
  return (
    <div className="page-head">
      <div className="stack" style={{ gap: 6 }}>
        <h1>{title}</h1>
        {desc && <p>{desc}</p>}
      </div>
      {children && <div className="row">{children}</div>}
    </div>
  );
}

export function BackLink({ to, children }) {
  return (
    <Link className="back" to={to}>
      ← {children}
    </Link>
  );
}

// 號碼布樣式的大數字：參賽號碼、付款倒數都用這個
export function Bib({ label, value, sub, urgent = false }) {
  return (
    <div className={`bib${urgent ? ' urgent' : ''}`}>
      <span className="pin-b" aria-hidden="true" />
      <div className="bib-label">{label}</div>
      <div className="bib-value">{value}</div>
      {sub && <div className="bib-sub">{sub}</div>}
    </div>
  );
}

// 倒數到 deadline，回傳剩餘秒數
export function useCountdown(deadline) {
  const target = new Date(deadline).getTime();
  const [left, setLeft] = useState(() => Math.max(0, Math.round((target - Date.now()) / 1000)));
  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, Math.round((target - Date.now()) / 1000))), 1000);
    return () => clearInterval(t);
  }, [target]);
  return left;
}

export function mmss(sec) {
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

export function EmptyState({ title, children }) {
  return (
    <div className="panel empty">
      <h2>{title}</h2>
      <div style={{ marginTop: 8 }}>{children}</div>
    </div>
  );
}

// 需要登入的頁面：未登入就導到登入頁，登入後回來
export function RequireRole({ roles, children }) {
  const { role } = useAuth();
  const location = useLocation();
  if (!roles.includes(role)) {
    return <Navigate to="/login" replace state={{ from: location.pathname, need: roles[0] }} />;
  }
  return children;
}
