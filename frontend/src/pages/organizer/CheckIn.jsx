import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { participants } from '../../data/mock.js';
import { findEvent, formatDateTime } from '../../lib/format.js';
import { BackLink, PageHead } from '../../components/ui.jsx';

// W14 現場報到（M08 故事 6–17）
// 示意：用輸入參賽號碼代替掃描 QR Code。正式版由後端驗證票券代碼是否有效、是否屬於這場活動。
export default function CheckIn() {
  const { eventId } = useParams();
  const event = findEvent(eventId);
  const [, refresh] = useState(0);
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);
  const [manualQ, setManualQ] = useState('');

  const checkedCount = participants.filter((p) => p.checkedInAt).length;

  function scan(e) {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (!c) return setResult({ tone: 'danger', title: '請輸入或掃描票券', text: '' });
    if (c.startsWith('X')) return setResult({ tone: 'danger', title: '不是這場活動的票券', text: '請確認報名者出示的是本場活動的電子票券。' });
    const p = participants.find((x) => x.bib === c);
    if (!p) return setResult({ tone: 'danger', title: '票券無效或已過期', text: '請報名者重新整理票券頁面，出示最新的 QR Code。' });
    if (p.checkedInAt)
      return setResult({ tone: 'warn', title: `${p.name} 已經報到過`, text: `報到時間 ${formatDateTime(p.checkedInAt)}，請勿重複報到。` });
    setResult({ tone: 'ok', title: `驗證成功：${p.name}`, text: `${p.bib}｜${p.group}｜尺寸 ${p.size}`, person: p });
  }

  function confirm(p) {
    p.checkedInAt = new Date().toISOString();
    setResult({ tone: 'ok', title: `${p.name} 完成報到`, text: `報到時間 ${formatDateTime(p.checkedInAt)}` });
    setCode('');
    refresh((n) => n + 1);
  }

  const manual = manualQ.trim() ? participants.filter((p) => [p.name, p.phone, p.idNo, p.bib].some((v) => v.includes(manualQ.trim()))) : [];

  return (
    <div className="page">
      <BackLink to="/organizer/events">回我的活動</BackLink>
      <PageHead title="現場報到" desc={event?.name}>
        <div className="stat" style={{ alignItems: 'flex-end' }}>
          <span className="small muted">已報到</span>
          <span className="num">
            {checkedCount}
            <span className="small muted"> ／ {participants.length}</span>
          </span>
        </div>
      </PageHead>

      <div className="split">
        <section className="main panel stack" aria-labelledby="scan-title">
          <h2 id="scan-title">掃描電子票券</h2>
          <form className="row" onSubmit={scan} style={{ alignItems: 'flex-end' }}>
            <label className="field" style={{ flex: 1, minWidth: 220 }}>
              票券代碼
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="示範：輸入 H0001、H0128 或 T0015" autoFocus />
            </label>
            <button className="btn btn-primary" type="submit">
              驗證票券
            </button>
          </form>
          {result && (
            <div className={`scan-result ${result.tone}`} role="status">
              <strong style={{ fontSize: 18 }}>{result.title}</strong>
              {result.text && <span>{result.text}</span>}
              {result.person && (
                <div>
                  <button className="btn btn-primary" type="button" onClick={() => confirm(result.person)}>
                    完成報到
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        <section className="side panel stack" aria-labelledby="manual-title">
          <h2 id="manual-title">人工報到</h2>
          <p className="small muted">報名者無法出示票券時，核對身分證件後在這裡報到。</p>
          <label className="field">
            查詢報名資料
            <input type="search" value={manualQ} onChange={(e) => setManualQ(e.target.value)} placeholder="姓名、電話或身分證字號" />
          </label>
          {manual.map((p) => (
            <div key={p.bib} className="reg-row" style={{ padding: 12 }}>
              <div className="info">
                <strong>
                  {p.name} <span className="num">{p.bib}</span>
                </strong>
                <span className="small muted">
                  {p.group}｜{p.idNo}
                </span>
              </div>
              {p.checkedInAt ? (
                <span className="small muted">已於 {formatDateTime(p.checkedInAt)} 報到</span>
              ) : (
                <button className="btn btn-outline btn-sm" type="button" onClick={() => confirm(p)}>
                  核對無誤，完成報到
                </button>
              )}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
