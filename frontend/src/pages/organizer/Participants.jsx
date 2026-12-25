import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { participants, SIZES } from '../../data/mock.js';
import { findEvent } from '../../lib/format.js';
import { BackLink, PageHead } from '../../components/ui.jsx';

function downloadCsv(rows) {
  const header = ['參賽號碼', '姓名', '電話', '身分證字號', '組別', '尺寸', '報到狀態'];
  const body = rows.map((p) => [p.bib, p.name, p.phone, p.idNo, p.group, p.size, p.checkedInAt ? '已報到' : '未報到']);
  const csv = [header, ...body].map((r) => r.join(',')).join('\n');
  const url = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = '參賽名單.csv';
  a.click();
  URL.revokeObjectURL(url);
}

// W13 參賽名單（M07 故事 2–6、M06 故事 11）
export default function Participants() {
  const { eventId } = useParams();
  const event = findEvent(eventId);
  const [q, setQ] = useState('');

  const rows = useMemo(() => {
    const k = q.trim();
    return participants.filter((p) => !k || [p.name, p.phone, p.idNo, p.bib].some((v) => v.includes(k)));
  }, [q]);

  const sizeCount = SIZES.map((s) => ({ s, n: participants.filter((p) => p.size === s).length }));

  return (
    <div className="page">
      <BackLink to="/organizer/events">回我的活動</BackLink>
      <PageHead title="參賽名單" desc={`${event?.name ?? ''}｜只會看到這場活動的正式報名（已付款）。`}>
        <button className="btn btn-outline" type="button" onClick={() => downloadCsv(rows)}>
          匯出名單（CSV）
        </button>
      </PageHead>

      <section className="panel stack" aria-labelledby="size-title">
        <h2 id="size-title">物資尺寸統計</h2>
        <div className="row" style={{ gap: 28 }}>
          {sizeCount.map(({ s, n }) => (
            <div className="stat" key={s}>
              <span className="small muted">{s}</span>
              <span className="num">{n}</span>
            </div>
          ))}
          <div className="stat">
            <span className="small muted">合計</span>
            <span className="num">{participants.length}</span>
          </div>
        </div>
      </section>

      <label className="field" style={{ maxWidth: 420 }}>
        搜尋參賽者
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="姓名、電話、身分證字號或參賽號碼" />
      </label>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>參賽號碼</th>
              <th>姓名</th>
              <th>電話</th>
              <th>身分證字號</th>
              <th>組別</th>
              <th>尺寸</th>
              <th>報到</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.bib}>
                <td className="num" style={{ fontSize: 18, fontWeight: 600 }}>{p.bib}</td>
                <td>{p.name}</td>
                <td>{p.phone}</td>
                <td>{p.idNo}</td>
                <td>{p.group}</td>
                <td>{p.size}</td>
                <td>{p.checkedInAt ? '已報到' : '未報到'}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan="7" className="empty">
                  找不到符合「{q}」的參賽者。
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
