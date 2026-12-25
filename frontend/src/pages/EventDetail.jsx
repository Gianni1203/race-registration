import { Link, useParams } from 'react-router-dom';
import { REFUND_RULES } from '../data/mock.js';
import { currentPrice, eventStatus, findEvent, formatDate, formatDateTime, groupStatus, money, remaining } from '../lib/format.js';
import { BackLink, Badge, EmptyState } from '../components/ui.jsx';
import Cover from '../components/Cover.jsx';

// W02 活動詳情（M02 故事 4–6、M05 故事 4 剩餘名額）
export default function EventDetail() {
  const { eventId } = useParams();
  const event = findEvent(eventId);
  if (!event) return <div className="page"><EmptyState title="找不到這場活動"><Link to="/">回活動列表</Link></EmptyState></div>;

  const s = eventStatus(event);
  const early = Date.now() <= new Date(event.earlyBirdEnd).getTime();

  return (
    <div className="page">
      <BackLink to="/">回活動列表</BackLink>
      <Cover name={event.cover} className="detail-cover" eager />
      <div className="stack" style={{ gap: 8 }}>
        <Badge tone={s.tone}>{s.label}</Badge>
        <h1>{event.name}</h1>
        <p className="muted">主辦單位：{event.organizer}</p>
        <p style={{ maxWidth: '40em' }}>{event.summary}</p>
      </div>

      <div className="split">
        <div className="main stack" style={{ gap: 24 }}>
          <section className="panel" aria-labelledby="groups-title">
            <h2 id="groups-title">組別與名額</h2>
            <div className="table-wrap" style={{ border: 0 }}>
              <table>
                <thead>
                  <tr>
                    <th>組別</th>
                    <th>費用</th>
                    <th>剩餘名額</th>
                    <th>狀態</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {event.groups.map((g) => {
                    const gs = groupStatus(event, g);
                    const price = currentPrice(event, g);
                    return (
                      <tr key={g.id}>
                        <td>
                          <strong>{g.name}</strong>
                          <div className="small muted">物資：{g.kit.join('、')}</div>
                        </td>
                        <td>
                          <span className="num" style={{ fontSize: 20, fontWeight: 600 }}>{money(price.amount)}</span>
                          <div className="small muted">{early ? `早鳥價，一般價 ${money(g.price)}` : '一般價'}</div>
                        </td>
                        <td>
                          <span className="num" style={{ fontSize: 20, fontWeight: 600 }}>{remaining(g).toLocaleString()}</span>
                          <span className="small muted"> ／ {g.quota.toLocaleString()}</span>
                        </td>
                        <td>
                          <Badge tone={gs.tone}>{gs.label}</Badge>
                        </td>
                        <td className="actions">
                          {gs.key === 'open' ? (
                            <Link className="btn btn-primary btn-sm" to={`/events/${event.id}/register?group=${g.id}`}>
                              報名這組
                            </Link>
                          ) : (
                            <span className="btn btn-sm" aria-disabled="true">
                              {gs.label}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="small muted" style={{ marginTop: 12 }}>
              剩餘名額已扣除別人保留中（已報名、尚未付款）的名額。早鳥價依你取得名額的時間判斷。
            </p>
          </section>

          <section className="panel" aria-labelledby="rules-title">
            <h2 id="rules-title">活動規章</h2>
            <p style={{ maxWidth: '40em' }}>{event.rules}</p>
          </section>

          <section className="panel" aria-labelledby="refund-title">
            <h2 id="refund-title">分段退費規則</h2>
            <div className="table-wrap" style={{ border: 0 }}>
              <table>
                <tbody>
                  {REFUND_RULES.map((r) => (
                    <tr key={r.label}>
                      <td>{r.label}</td>
                      <td style={{ textAlign: 'right' }}>{r.rate === 0 ? '不退費' : `退 ${r.rate * 100}%`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <aside className="side panel stack">
          <h2>活動資訊</h2>
          <dl className="kv">
            <dt>活動日期</dt>
            <dd>{formatDate(event.eventDate)}</dd>
            <dt>地點</dt>
            <dd>{event.address}</dd>
            <dt>報名開始</dt>
            <dd>{formatDateTime(event.regStart)}</dd>
            <dt>報名截止</dt>
            <dd>{formatDateTime(event.regEnd)}</dd>
            <dt>早鳥截止</dt>
            <dd>{formatDateTime(event.earlyBirdEnd)}</dd>
          </dl>
          {s.key === 'open' && (
            <Link className="btn btn-primary btn-block" to={`/events/${event.id}/register`}>
              我要報名
            </Link>
          )}
        </aside>
      </div>
    </div>
  );
}
