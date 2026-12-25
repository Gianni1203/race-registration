import { Link, useParams, useSearchParams } from 'react-router-dom';
import { orders } from '../data/mock.js';
import { findEvent, findGroup, money } from '../lib/format.js';
import { Bib, EmptyState } from '../components/ui.jsx';

// W06 付款結果頁（M06 故事 9、10、M09 故事 2）
export default function PaymentResult() {
  const { orderId } = useParams();
  const [params] = useSearchParams();
  const order = orders.find((o) => o.id === orderId);
  if (!order) return <div className="page"><EmptyState title="找不到這筆訂單"><Link to="/member/registrations">看我的報名紀錄</Link></EmptyState></div>;
  const event = findEvent(order.eventId);
  const group = findGroup(event, order.groupId);
  const status = params.get('status') ?? (order.status === 'paid' ? 'success' : 'failed');

  if (status === 'success') {
    return (
      <div className="page" style={{ maxWidth: 640, margin: '0 auto' }}>
        <h1>報名成功</h1>
        <p className="muted">
          已收到 {money(order.amount)} 的付款，確認信已寄到你的電子信箱。
        </p>
        <Bib label="你的參賽號碼" value={order.bib} sub={`${event.name}｜${group.name}`} />
        <div className="row">
          <Link className="btn btn-primary" to={`/member/tickets/${order.ticketId}`}>
            查看電子票券
          </Link>
          <Link className="btn btn-quiet" to="/member/registrations">
            看我的報名紀錄
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page" style={{ maxWidth: 640, margin: '0 auto' }}>
      <h1>付款沒有完成</h1>
      <p className="notice warn">
        這次付款失敗，名額仍為你保留到付款期限為止。你可以在期限內重新付款。
      </p>
      <div className="row">
        <Link className="btn btn-primary" to={`/orders/${order.id}/pay`}>
          重新付款
        </Link>
        <Link className="btn btn-quiet" to={`/member/orders/${order.id}`}>
          看訂單詳情
        </Link>
      </div>
    </div>
  );
}
