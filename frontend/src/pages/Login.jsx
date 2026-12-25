import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const TABS = [
  { key: 'login', label: '登入' },
  { key: 'signup', label: '註冊' },
  { key: 'forgot', label: '忘記密碼' },
];

// W03 登入、註冊／忘記密碼、信箱驗證（M01 故事 1–3、7–10、16–20、23、24）
export default function Login() {
  const [tab, setTab] = useState('login');
  const [demoRole, setDemoRole] = useState('runner');
  const [sent, setSent] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;
  const need = location.state?.need;

  function handleLogin(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email');
    if (!email) {
      setError('請輸入電子信箱');
      return;
    }
    const role = need ?? demoRole;
    login(role);
    navigate(from ?? (role === 'admin' ? '/admin/members' : role === 'organizer' ? '/organizer/events' : '/'), { replace: true });
  }

  return (
    <div className="page" style={{ maxWidth: 520, margin: '0 auto' }}>
      <h1>{tab === 'signup' ? '建立帳號' : tab === 'forgot' ? '重設密碼' : '登入'}</h1>
      {from && <p className="notice">請先登入，登入後會回到剛才的頁面。</p>}

      <div className="tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => {
              setTab(t.key);
              setSent('');
              setError('');
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'login' && (
        <form className="panel stack" onSubmit={handleLogin} noValidate>
          <label className={`field${error ? ' invalid' : ''}`}>
            電子信箱
            <input name="email" type="email" autoComplete="email" defaultValue="runner@example.com" onChange={() => setError('')} />
            {error && <span className="error">{error}</span>}
          </label>
          <label className="field">
            密碼
            <input name="password" type="password" autoComplete="current-password" defaultValue="demo1234" />
          </label>
          {!need && (
            <label className="field">
              示範用：登入身分
              <select value={demoRole} onChange={(e) => setDemoRole(e.target.value)}>
                <option value="runner">報名者</option>
                <option value="organizer">主辦方（同一個帳號）</option>
                <option value="admin">平台管理員</option>
              </select>
              <span className="hint">串接後端後拿掉，改由帳號權限決定。</span>
            </label>
          )}
          <button className="btn btn-primary" type="submit">
            登入
          </button>
        </form>
      )}

      {tab === 'signup' &&
        (sent ? (
          <div className="notice ok">驗證信已寄到 {sent}。打開信裡的連結完成信箱驗證後，就能登入報名。</div>
        ) : (
          <form
            className="panel stack"
            onSubmit={(e) => {
              e.preventDefault();
              const email = new FormData(e.currentTarget).get('email');
              if (!email) return setError('請輸入電子信箱');
              setSent(email);
            }}
            noValidate
          >
            <label className="field">
              姓名
              <input name="name" autoComplete="name" />
            </label>
            <label className={`field${error ? ' invalid' : ''}`}>
              電子信箱
              <input name="email" type="email" autoComplete="email" onChange={() => setError('')} />
              {error && <span className="error">{error}</span>}
            </label>
            <label className="field">
              密碼
              <input name="password" type="password" autoComplete="new-password" />
              <span className="hint">至少 8 個字元。</span>
            </label>
            <p className="small muted">註冊後預設為報名者；之後可以用同一個帳號切換成主辦方，不用另外申請。</p>
            <button className="btn btn-primary" type="submit">
              建立帳號並寄出驗證信
            </button>
          </form>
        ))}

      {tab === 'forgot' &&
        (sent ? (
          <div className="notice ok">重設密碼的連結已寄到 {sent}，點信裡的連結就能設定新密碼。</div>
        ) : (
          <form
            className="panel stack"
            onSubmit={(e) => {
              e.preventDefault();
              const email = new FormData(e.currentTarget).get('email');
              if (!email) return setError('請輸入註冊時用的電子信箱');
              setSent(email);
            }}
            noValidate
          >
            <label className={`field${error ? ' invalid' : ''}`}>
              註冊時用的電子信箱
              <input name="email" type="email" autoComplete="email" onChange={() => setError('')} />
              {error && <span className="error">{error}</span>}
            </label>
            <button className="btn btn-primary" type="submit">
              寄出重設密碼連結
            </button>
          </form>
        ))}
    </div>
  );
}
