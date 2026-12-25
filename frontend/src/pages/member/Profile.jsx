import { useState } from 'react';
import { currentUser } from '../../data/mock.js';
import { Badge, PageHead } from '../../components/ui.jsx';

// W07 個人資料與主辦單位資料（M01 故事 4–6、11–15）
export default function Profile() {
  const [profile, setProfile] = useState({ ...currentUser });
  const [org, setOrg] = useState({ ...currentUser.organizer });
  const [saved, setSaved] = useState('');
  const [pw, setPw] = useState({ current: '', next: '' });
  const [pwError, setPwError] = useState('');

  const save = (what) => (e) => {
    e.preventDefault();
    if (what === '密碼') {
      if (pw.next.length < 8) return setPwError('新密碼至少要 8 個字元');
      setPw({ current: '', next: '' });
    }
    setSaved(`已儲存${what}`);
  };

  return (
    <div className="page" style={{ maxWidth: 820 }}>
      <PageHead title="會員中心" desc="個人資料會自動帶入報名表單。主辦單位資料用在你以主辦方身分辦活動時。" />
      {saved && <p className="notice ok" role="status">{saved}</p>}

      <form className="panel stack" onSubmit={save('個人資料')}>
        <div className="page-head">
          <h2>個人資料</h2>
          {profile.emailVerified ? <Badge tone="ok">信箱已驗證</Badge> : <Badge tone="warn">信箱未驗證</Badge>}
        </div>
        <div className="grid-fields">
          <label className="field">
            姓名
            <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} autoComplete="name" />
          </label>
          <label className="field">
            電子信箱
            <input value={profile.email} type="email" onChange={(e) => setProfile({ ...profile, email: e.target.value })} autoComplete="email" />
          </label>
          <label className="field">
            手機
            <input value={profile.phone} type="tel" onChange={(e) => setProfile({ ...profile, phone: e.target.value })} autoComplete="tel" />
          </label>
          <label className="field">
            生日
            <input value={profile.birthday} type="date" onChange={(e) => setProfile({ ...profile, birthday: e.target.value })} />
          </label>
        </div>
        <div>
          <button className="btn btn-primary" type="submit">
            儲存個人資料
          </button>
        </div>
      </form>

      <form className="panel stack" onSubmit={save('主辦單位資料')}>
        <h2>主辦單位資料</h2>
        <fieldset className="row" style={{ border: 0, padding: 0 }}>
          <legend className="small muted" style={{ fontWeight: 400, fontSize: 14, padding: 0 }}>
            以什麼身分辦活動
          </legend>
          {['個人', '組織'].map((t) => (
            <label className="choice" key={t} style={{ minHeight: 44 }}>
              <input type="radio" name="orgType" checked={org.type === t} onChange={() => setOrg({ ...org, type: t })} />
              {t}
            </label>
          ))}
        </fieldset>
        <div className="grid-fields">
          <label className="field">
            主辦單位名稱
            <input value={org.name} onChange={(e) => setOrg({ ...org, name: e.target.value })} />
          </label>
          <label className="field">
            聯絡信箱
            <input value={org.contactEmail} type="email" onChange={(e) => setOrg({ ...org, contactEmail: e.target.value })} />
          </label>
          <label className="field">
            聯絡電話
            <input value={org.contactPhone} type="tel" onChange={(e) => setOrg({ ...org, contactPhone: e.target.value })} />
          </label>
        </div>
        <div>
          <button className="btn btn-primary" type="submit">
            儲存主辦單位資料
          </button>
        </div>
      </form>

      <form className="panel stack" onSubmit={save('密碼')} noValidate>
        <h2>修改密碼</h2>
        <div className="grid-fields">
          <label className="field">
            目前密碼
            <input type="password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} autoComplete="current-password" />
          </label>
          <label className={`field${pwError ? ' invalid' : ''}`}>
            新密碼
            <input
              type="password"
              value={pw.next}
              onChange={(e) => (setPw({ ...pw, next: e.target.value }), setPwError(''))}
              autoComplete="new-password"
            />
            {pwError ? <span className="error">{pwError}</span> : <span className="hint">至少 8 個字元</span>}
          </label>
        </div>
        <div>
          <button className="btn btn-primary" type="submit">
            更新密碼
          </button>
        </div>
      </form>
    </div>
  );
}
