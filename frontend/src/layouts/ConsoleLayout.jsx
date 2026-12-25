import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const MENUS = {
  organizer: {
    title: '主辦方後台',
    links: [{ to: '/organizer/events', label: '我的活動' }],
  },
  admin: {
    title: '平台管理後台',
    links: [
      { to: '/admin/members', label: '會員與主辦管理' },
      { to: '/admin/events', label: '活動管理' },
      { to: '/admin/orders', label: '訂單與金流對帳' },
    ],
  },
};

// 主辦方後台（W11～W14）與平台管理後台（W15～W17）共用的外框
export default function ConsoleLayout({ area }) {
  const { user, switchRole, logout } = useAuth();
  const navigate = useNavigate();
  const menu = MENUS[area];

  return (
    <>
      <header className="site-header">
        <div className="container" style={{ maxWidth: 'none' }}>
          <Link to="/" className="brand">
            <span className="brand-mark num">RUN</span>
            {menu.title}
          </Link>
          <nav className="site-nav" aria-label="帳號">
            <span className="small" style={{ color: 'var(--fg-soft)', padding: '0 8px' }}>
              {user?.name}
            </span>
            {area === 'organizer' && (
              <button
                type="button"
                className="role-switch"
                onClick={() => {
                  switchRole();
                  navigate('/');
                }}
              >
                切換為報名者
              </button>
            )}
            <button
              type="button"
              className="role-switch"
              onClick={() => {
                logout();
                navigate('/');
              }}
            >
              登出
            </button>
          </nav>
        </div>
      </header>
      <div className="console">
        <nav className="console-nav" aria-label={menu.title}>
          <div className="label">{menu.title}</div>
          {menu.links.map((l) => (
            <NavLink key={l.to} to={l.to}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <main className="console-main">
          <div className="container" style={{ maxWidth: 1080 }}>
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
}
