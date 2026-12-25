import { useState } from 'react';
import { Link } from 'react-router-dom';
import { orders } from '../../data/mock.js';
import { effectiveStatus, findEvent, findGroup, formatDate, formatDateTime, ORDER_STATUS } from '../../lib/format.js';
import { Badge, EmptyState, PageHead, mmss, useCountdown } from '../../components/ui.jsx';

const FILTERS = [
  { key: 'all', label: '全部' },
  { key: 'pending', label: '待付款' },
  { key: 'paid', label: '報名成功' },
  { key: 'closed', label: '逾時／取消／退款' },
];

function PayDeadline({ order }) {
  const left = useCountdown(order.expiresAt);
  return (
    <span>
      付款期限 {formatDateTime(order.expiresAt)}（剩 <span className="num">{mmss(left)}</span>）
    </span>
  );
}

// W08 我的報名紀錄（M04 故事 9、10、M07 故事 1）
export default function MyRegistrations() {
  const [filter, setFilter] = useState('all');
  const rows = orders
    .map((o) => ({ ...o, shown: effectiveStatus(o) }))
    .filter((o) => {
      if (filter === 'all') return true;
      if (filter === 'closed') return ['expired', 'cancelled', 'refunded'].includes(o.shown);
      return o.shown === filter;
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <div className="page">
      <PageHead title="我的報名紀錄" desc="只會顯示你自己的報名。付款前可以修改個人資料；組別不能改，要換組別請先取消再重新報名。" />

      <div className="tabs" role="tablist" aria-label="報名狀態">
        {FILTERS.map((f) => (
          <button key={f.key} type="button" role="tab" aria-selected={filter === f.key} onClick={() => setFilter(f.key)}>
            {f.label}
          </button>
        ))}
      </div>

      {rows.length === 0 ? (
        <EmptyState title="這裡還沒有報名紀錄">
          <Link className="btn btn-primary" to="/">
            去找一場路跑
          </Link>
        </EmptyState>
      ) : (
        <div className="stack">
          {rows.map((o) => {
            const event = findEvent(o.eventId);
            const group = findGroup(event, o.groupId);
            const st = ORDER_STATUS[o.shown];
            return (
              <article className="reg-row" key={o.id}>
                <div className="info">
                  <div className="row" style={{ gap: 8 }}>
                    <Badge tone={st.tone}>{st.label}</Badge>
                    <span className="small muted num">{o.id}</span>
                  </div>
                  <h3>
                    {event.name}｜{group.name}
                  </h3>
                  <p className="small muted">
                    {formatDate(event.eventDate)}
                    {o.shown === 'paid' && (
                      <>
                        ｜參賽號碼 <strong className="num" style={{ fontSize: 18, color: 'var(--ink)' }}>{o.bib}</strong>
                      </>
                    )}
                    {o.shown === 'pending' && (
                      <>
                        ｜<PayDeadline order={o} />
                      </>
                    )}
                    {o.shown === 'expired' && '｜沒有在付款期限內完成付款，名額已釋出'}
                  </p>
                </div>
                <div className="row">
                  {o.shown === 'pending' && (
                    <Link className="btn btn-primary" to={`/orders/${o.id}/pay`}>
                      前往付款
                    </Link>
                  )}
                  {o.shown === 'paid' && (
                    <Link className="btn btn-primary" to={`/member/tickets/${o.ticketId}`}>
                      電子票券
                    </Link>
                  )}
                  {o.shown === 'expired' ? (
                    <Link className="btn btn-quiet" to={`/events/${event.id}`}>
                      重新報名
                    </Link>
                  ) : (
                    <Link className="btn btn-quiet" to={`/member/orders/${o.id}`}>
                      {o.shown === 'pending' ? '修改資料／取消' : '訂單詳情'}
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
