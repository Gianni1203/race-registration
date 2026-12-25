import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { orders, SIZES } from '../../data/mock.js';
import { effectiveStatus, findEvent, findGroup, formatDate, formatDateTime, money, ORDER_STATUS, refundQuote } from '../../lib/format.js';
import { BackLink, Badge, EmptyState } from '../../components/ui.jsx';

// W09 訂單詳情與取消退款（M06 故事 2、5、7、8、M10 故事 4、21）
export default function OrderDetail() {
  const { orderId } = useParams();
  const order = orders.find((o) => o.id === orderId);
  const [, refresh] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(() => ({ ...order?.participant }));
  const [message, setMessage] = useState('');

  if (!order) return <div className="page"><EmptyState title="找不到這筆訂單"><Link to="/member/registrations">看我的報名紀錄</Link></EmptyState></div>;
  const event = findEvent(order.eventId);
  const group = findGroup(event, order.groupId);
  const status = effectiveStatus(order);
  const st = ORDER_STATUS[status];
  const quote = refundQuote(event, order.amount);

  function cancel() {
    if (status === 'pending') {
      order.status = 'cancelled';
      group.reserved = Math.max(0, group.reserved - 1);
      setMessage('已取消訂單，名額已釋出。');
    } else {
      order.status = 'refunded';
      group.sold = Math.max(0, group.sold - 1);
      setMessage(`已取消報名，將退款 ${money(quote.refund)} 到原付款方式。`);
    }
    setConfirming(false);
    refresh((n) => n + 1);
  }

  return (
    <div className="page" style={{ maxWidth: 820 }}>
      <BackLink to="/member/registrations">回我的報名紀錄</BackLink>
      <div className="page-head">
        <div className="stack" style={{ gap: 6 }}>
          <Badge tone={st.tone}>{st.label}</Badge>
          <h1>訂單詳情</h1>
        </div>
      </div>
      {message && <p className="notice ok" role="status">{message}</p>}

      <section className="panel stack">
        <dl className="kv">
          <dt>訂單編號</dt>
          <dd className="num">{order.id}</dd>
          <dt>活動</dt>
          <dd>
            <Link to={`/events/${event.id}`}>{event.name}</Link>
          </dd>
          <dt>活動日期</dt>
          <dd>{formatDate(event.eventDate)}</dd>
          <dt>組別</dt>
          <dd>{group.name}</dd>
          {order.bib && (
            <>
              <dt>參賽號碼</dt>
              <dd className="num" style={{ fontSize: 22, fontWeight: 700 }}>{order.bib}</dd>
            </>
          )}
          <dt>建立時間</dt>
          <dd>{formatDateTime(order.createdAt)}</dd>
          {status === 'pending' && (
            <>
              <dt>付款期限</dt>
              <dd>{formatDateTime(order.expiresAt)}</dd>
            </>
          )}
          {order.paidAt && (
            <>
              <dt>付款時間</dt>
              <dd>{formatDateTime(order.paidAt)}</dd>
            </>
          )}
          <dt className="total">金額（{order.priceType}）</dt>
          <dd className="total num">{money(order.amount)}</dd>
        </dl>
      </section>

      <section className="panel stack">
        <div className="page-head">
          <h2>參賽者資料</h2>
          {status === 'pending' && !editing && (
            <button className="btn btn-quiet btn-sm" type="button" onClick={() => setEditing(true)}>
              修改資料
            </button>
          )}
        </div>
        {editing ? (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              order.participant = { ...draft };
              setEditing(false);
              setMessage('已更新參賽者資料。');
            }}
          >
            <div className="grid-fields">
              <label className="field">
                姓名
                <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
              </label>
              <label className="field">
                衣服尺寸
                <select value={draft.size} onChange={(e) => setDraft({ ...draft, size: e.target.value })}>
                  {SIZES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            </div>
            <p className="small muted">組別不能修改，要換組別請先取消再重新報名。</p>
            <div className="row">
              <button className="btn btn-primary" type="submit">
                儲存修改
              </button>
              <button className="btn btn-quiet" type="button" onClick={() => setEditing(false)}>
                放棄修改
              </button>
            </div>
          </form>
        ) : (
          <dl className="kv">
            <dt>姓名</dt>
            <dd>{order.participant.name}</dd>
            <dt>衣服尺寸</dt>
            <dd>{order.participant.size}</dd>
          </dl>
        )}
      </section>

      {(status === 'pending' || status === 'paid') && (
        <section className="panel stack">
          <h2>{status === 'paid' ? '取消報名與退款' : '取消訂單'}</h2>
          {status === 'paid' ? (
            <p>
              今天距離活動還有 <span className="num">{quote.days}</span> 天，適用「{quote.rule.label}」，可退{' '}
              <strong className="num">{money(quote.refund)}</strong>。
            </p>
          ) : (
            <p>取消後名額會立即釋出，之後想參加需要重新報名。</p>
          )}
          {confirming ? (
            <div className="notice warn stack">
              <span>確定要{status === 'paid' ? '取消報名並退款' : '取消這筆訂單'}嗎？這個動作無法復原。</span>
              <div className="row">
                <button className="btn btn-danger" type="button" onClick={cancel}>
                  {status === 'paid' ? `確定取消並退款 ${money(quote.refund)}` : '確定取消訂單'}
                </button>
                <button className="btn btn-quiet" type="button" onClick={() => setConfirming(false)}>
                  不要取消
                </button>
              </div>
            </div>
          ) : (
            <div className="row">
              <button className="btn btn-danger" type="button" onClick={() => setConfirming(true)}>
                {status === 'paid' ? '取消報名' : '取消訂單'}
              </button>
              {status === 'pending' && (
                <Link className="btn btn-primary" to={`/orders/${order.id}/pay`}>
                  前往付款
                </Link>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
