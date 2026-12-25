import { useState } from 'react';
import { members } from '../../data/mock.js';
import { Badge, PageHead } from '../../components/ui.jsx';

// W15 會員管理（M10 故事 6–11、13、14）
export default function Members() {
  const [list, setList] = useState(members);
  const [q, setQ] = useState('');
  const [pending, setPending] = useState(null); // { id, action }
  const [message, setMessage] = useState('');

  const update = (id, patch) => setList((l) => l.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  const shown = list.filter((m) => !q.trim() || m.name.includes(q.trim()) || m.email.includes(q.trim()));

  function apply(m, action) {
    if (action === 'disable') update(m.id, { status: 'disabled' });
    if (action === 'enable') update(m.id, { status: 'active' });
    if (action === 'revoke') update(m.id, { organizer: false });
    setMessage(
      action === 'revoke'
        ? `已撤銷 ${m.name} 的主辦權限。旗下未結束的活動會自動取消、停止報名，已付款訂單全額退款；報名者身分與個人紀錄保留。`
        : action === 'disable'
          ? `已停用 ${m.name} 的帳號。`
          : `已恢復 ${m.name} 的帳號。`,
    );
    setPending(null);
  }

  const ACTION_TEXT = { disable: '停用帳號', enable: '恢復帳號', revoke: '撤銷主辦權限' };

  return (
    <div className="page">
      <PageHead title="會員與主辦管理" desc="停用帳號與撤銷主辦權限是兩件事，可以分開處理。" />
      {message && <p className="notice ok" role="status">{message}</p>}
      <label className="field" style={{ maxWidth: 420 }}>
        搜尋會員
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="姓名或電子信箱" />
      </label>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>會員</th>
              <th>加入日期</th>
              <th>身分</th>
              <th>帳號狀態</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {shown.map((m) => (
              <tr key={m.id}>
                <td>
                  <strong>{m.name}</strong>
                  <div className="small muted">{m.email}</div>
                </td>
                <td>{m.joinedAt}</td>
                <td>{m.organizer ? '報名者＋主辦方' : '報名者'}</td>
                <td>{m.status === 'active' ? <Badge tone="ok">使用中</Badge> : <Badge tone="danger">已停用</Badge>}</td>
                <td className="actions">
                  {pending?.id === m.id ? (
                    <div className="row" style={{ justifyContent: 'flex-end', gap: 8 }}>
                      <span className="small">確定{ACTION_TEXT[pending.action]}？</span>
                      <button className="btn btn-danger btn-sm" type="button" onClick={() => apply(m, pending.action)}>
                        確定{ACTION_TEXT[pending.action]}
                      </button>
                      <button className="btn btn-quiet btn-sm" type="button" onClick={() => setPending(null)}>
                        取消
                      </button>
                    </div>
                  ) : (
                    <div className="row" style={{ justifyContent: 'flex-end', gap: 8 }}>
                      {m.organizer && (
                        <button className="btn btn-quiet btn-sm" type="button" onClick={() => setPending({ id: m.id, action: 'revoke' })}>
                          撤銷主辦權限
                        </button>
                      )}
                      {m.status === 'active' ? (
                        <button className="btn btn-danger btn-sm" type="button" onClick={() => setPending({ id: m.id, action: 'disable' })}>
                          停用帳號
                        </button>
                      ) : (
                        <button className="btn btn-outline btn-sm" type="button" onClick={() => setPending({ id: m.id, action: 'enable' })}>
                          恢復帳號
                        </button>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
