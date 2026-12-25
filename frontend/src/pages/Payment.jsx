import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { orders } from '../data/mock.js';
import { findEvent, findGroup, money } from '../lib/format.js';
import { Bib, EmptyState, mmss, useCountdown } from '../components/ui.jsx';

// W05 付款頁（M05 故事 1–3、M06 故事 1、3、4、6）
export default function Payment() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const order = orders.find((o) => o.id === orderId);
  const left = useCountdown(order?.expiresAt ?? Date.now());
  const [paying, setPaying] = useState(false);

  if (!order) return <div className="page"><EmptyState title="找不到這筆訂單"><Link to="/member/registrations">看我的報名紀錄</Link></EmptyState></div>;
  const event = findEvent(order.eventId);
  const group = findGroup(event, order.groupId);

  if (order.status !== 'pending') {
    return (
      <div className="page" style={{ maxWidth: 640 }}>
        <h1>這筆訂單不需要付款</h1>
        <p className="notice">目前狀態不是待付款，請到訂單詳情查看。</p>
        <Link className="btn btn-primary" to={`/member/orders/${order.id}`}>
          看訂單詳情
        </Link>
      </div>
    );
  }

  const expired = left === 0;

  // 示意：模擬藍新金流回傳。正式版會導到金流頁，付款結果以後端收到的 Webhook 為準（M06）。
  function pay(result) {
    setPaying(true);
    setTimeout(() => {
      if (result === 'success') {
        order.status = 'paid';
        order.paidAt = new Date().toISOString();
        order.bib = `${group.distance === '全馬' ? 'F' : group.distance === '半馬' ? 'H' : 'T'}${String(group.sold + 1).padStart(4, '0')}`;
        order.ticketId = `t-${order.id}`;
        group.reserved -= 1;
        group.sold += 1;
      }
      navigate(`/orders/${order.id}/result?status=${result}`);
    }, 600);
  }

  return (
    <div className="page" style={{ maxWidth: 760, margin: '0 auto' }}>
      <h1>付款</h1>

      {expired ? (
        <div className="notice danger">
          付款時間已過，這筆訂單已自動取消，名額也已釋出。想參加請
          <Link to={`/events/${event.id}`}>重新報名</Link>。
        </div>
      ) : (
        <Bib label="名額已為你保留，剩餘付款時間" value={mmss(left)} sub="時間到還沒付款，訂單會自動取消並釋出名額" urgent={left < 120} />
      )}

      <section className="panel stack" aria-labelledby="order-title">
        <h2 id="order-title">訂單明細</h2>
        <dl className="kv">
          <dt>訂單編號</dt>
          <dd className="num">{order.id}</dd>
          <dt>活動</dt>
          <dd>{event.name}</dd>
          <dt>組別</dt>
          <dd>{group.name}</dd>
          <dt>參賽者</dt>
          <dd>{order.participant.name}</dd>
          <dt>價格方案</dt>
          <dd>{order.priceType}（已鎖定）</dd>
          <dt className="total">應付金額</dt>
          <dd className="total num">{money(order.amount)}</dd>
        </dl>
        <p className="small muted">保留期間內，就算跨過早鳥截止時間，金額也不會變。</p>
      </section>

      {!expired && (
        <div className="stack">
          <button className="btn btn-primary btn-block" type="button" disabled={paying} onClick={() => pay('success')}>
            {paying ? '正在前往付款…' : `前往付款 ${money(order.amount)}（藍新金流）`}
          </button>
          <div className="row small" style={{ justifyContent: 'space-between' }}>
            <button className="btn btn-quiet btn-sm" type="button" disabled={paying} onClick={() => pay('failed')}>
              示範：模擬付款失敗
            </button>
            <Link to="/member/registrations">稍後再付，先看我的報名</Link>
          </div>
        </div>
      )}
    </div>
  );
}
