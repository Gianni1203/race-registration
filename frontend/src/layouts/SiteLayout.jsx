import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// 報名者前台的外框（W01～W10）
export default function SiteLayout() {
  const { role, user, switchRole, logout } = useAuth();
  const navigate = useNavigate();
  const isHome = useLocation().pathname === '/'; // 首頁主視覺要滿版，自己管寬度

  return (
    <>
      <header className="site-header">
        <div className="container">
          <Link to="/" className="brand">
            <span className="brand-mark num">RUN</span>路跑報名平台
          </Link>
          <nav className="site-nav" aria-label="主選單">
            <NavLink to="/" end>
              找活動
            </NavLink>
            {role === 'guest' ? (
              <NavLink to="/login">登入／註冊</NavLink>
            ) : (
              <>
                <NavLink to="/member/registrations">我的報名</NavLink>
                <NavLink to="/member/profile">{user?.name ?? '會員中心'}</NavLink>
                {role === 'admin' ? (
                  <button type="button" className="role-switch" onClick={() => navigate('/admin/members')}>
                    平台管理後台
                  </button>
                ) : (
                  <button
                    type="button"
                    className="role-switch"
                    onClick={() => {
                      if (role !== 'organizer') switchRole();
                      navigate('/organizer/events');
                    }}
                  >
                    {role === 'organizer' ? '回主辦方後台' : '切換為主辦方'}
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
              </>
            )}
          </nav>
        </div>
      </header>
      <div className="demo-note">
        <div className="container">目前為示意資料，尚未串接後端。</div>
      </div>
      <main>
        {isHome ? (
          <Outlet />
        ) : (
          <div className="container">
            <Outlet />
          </div>
        )}
      </main>
      <footer className="site-footer">
        <div className="container">路跑報名平台｜團隊專題 #B-3</div>
      </footer>
    </>
  );
}
