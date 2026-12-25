import { useState } from 'react';
import { events } from '../../data/mock.js';
import { eventStatus, formatDate } from '../../lib/format.js';
import { Badge, PageHead } from '../../components/ui.jsx';

// W16 活動管理（M10 故事 12、M03 故事 12、M02 故事 9）
export default function AdminEvents() {
  const [cancelled, setCancelled] = useState([]);
  const [pending, setPending] = useState(null);
  const [q, setQ] = useState('');
  const [message, setMessage] = useState('');

  const shown = events.filter((e) => !q.trim() || e.name.includes(q.trim()) || e.organizer.includes(q.trim()));

  return (
    <div className="page">
      <PageHead title="活動管理" desc="查看全站活動與上架狀態。取消活動後，系統會自動取消待付款訂單、全額退款已付款訂單，並讓電子票券失效。" />
      {message && <p className="notice ok" role="status">{message}</p>}
      <label className="field" style={{ maxWidth: 420 }}>
        搜尋活動或主辦單位
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>活動</th>
              <th>主辦單位</th>
              <th>活動日期</th>
              <th>狀態</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {shown.map((e) => {
              const isCancelled = cancelled.includes(e.id);
              const s = eventStatus(e);
              return (
                <tr key={e.id}>
                  <td>
                    <strong>{e.name}</strong>
                  </td>
                  <td>{e.organizer}</td>
                  <td>{formatDate(e.eventDate)}</td>
                  <td>{isCancelled ? <Badge tone="danger">已取消</Badge> : <Badge tone={s.tone}>{s.label}</Badge>}</td>
                  <td className="actions">
                    {isCancelled ? null : pending === e.id ? (
                      <div className="row" style={{ justifyContent: 'flex-end', gap: 8 }}>
                        <button
                          className="btn btn-danger btn-sm"
                          type="button"
                          onClick={() => {
                            setCancelled([...cancelled, e.id]);
                            setPending(null);
                            setMessage(`已取消「${e.name}」，相關訂單會自動取消或全額退款。`);
                          }}
                        >
                          確定取消活動
                        </button>
                        <button className="btn btn-quiet btn-sm" type="button" onClick={() => setPending(null)}>
                          不要取消
                        </button>
                      </div>
                    ) : (
                      <button className="btn btn-danger btn-sm" type="button" onClick={() => setPending(e.id)}>
                        取消活動
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
