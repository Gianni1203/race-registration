import { Link, useParams } from 'react-router-dom';
import { orders, tickets } from '../../data/mock.js';
import { findEvent, findGroup, formatDateTime } from '../../lib/format.js';
import { BackLink, EmptyState } from '../../components/ui.jsx';
import QrCode from '../../components/QrCode.jsx';

// W10 我的電子票券（M08 故事 1–5、M10 故事 5、21）
export default function MyTicket() {
  const { ticketId } = useParams();
  const order = orders.find((o) => o.ticketId === ticketId && o.status === 'paid');
  if (!order) {
    return (
      <div className="page">
        <EmptyState title="這張票券無法使用">
          可能是訂單已取消、退款，或活動已被取消。<Link to="/member/registrations">看我的報名紀錄</Link>
        </EmptyState>
      </div>
    );
  }
  const event = findEvent(order.eventId);
  const group = findGroup(event, order.groupId);
  const ticket = tickets.find((t) => t.id === ticketId);
  const checkedIn = ticket?.checkedInAt;

  return (
    <div className="page">
      <BackLink to="/member/registrations">回我的報名紀錄</BackLink>
      <article className="ticket" aria-label="電子票券">
        <div className="ticket-head stack" style={{ gap: 4 }}>
          <span className="small muted">電子票券</span>
          <h1 style={{ fontSize: 24 }}>{event.name}</h1>
          <span className="small muted">
            {formatDateTime(event.eventDate)}｜{event.address}
          </span>
        </div>
        <div className="ticket-qr">
          {checkedIn ? <p className="notice ok">已於 {formatDateTime(checkedIn)} 完成報到</p> : <QrCode ticketId={ticketId} />}
        </div>
        <div className="ticket-foot">
          <div className="stat">
            <span className="small muted">參賽者</span>
            <strong>{order.participant.name}</strong>
          </div>
          <div className="stat">
            <span className="small muted">參賽號碼</span>
            <span className="num">{order.bib}</span>
          </div>
          <div className="stat">
            <span className="small muted">組別</span>
            <strong>{group.name}</strong>
          </div>
          <div className="stat">
            <span className="small muted">報到狀態</span>
            <strong>{checkedIn ? '已報到' : '尚未報到'}</strong>
          </div>
        </div>
      </article>
      <p className="small muted" style={{ textAlign: 'center' }}>
        到現場打開這一頁給工作人員掃描。無法出示時，可以請工作人員核對身分後人工報到。
      </p>
    </div>
  );
}
