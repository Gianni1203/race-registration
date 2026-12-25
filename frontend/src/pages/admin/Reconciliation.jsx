import { useState } from 'react';
import { allOrders, REFUND_RULES } from '../../data/mock.js';
import { money, ORDER_STATUS } from '../../lib/format.js';
import { Badge, PageHead } from '../../components/ui.jsx';

// W17 訂單與金流對帳（M06 故事 12–15、M03 故事 12 平台統一退費規則）
export default function Reconciliation() {
  const [status, setStatus] = useState('');
  const rows = allOrders.filter((o) => !status || o.status === status);
  const paid = allOrders.filter((o) => o.status === 'paid');
  const issues = allOrders.filter((o) => o.gateway.includes('待查'));

  return (
    <div className="page">
      <PageHead title="訂單與金流對帳" desc="比對平台訂單與金流回傳的付款結果。訂單可以取消，但不能編輯內容。" />

      <section className="panel">
        <div className="row" style={{ gap: 40 }}>
          <div className="stat">
            <span className="small muted">已付款訂單</span>
            <span className="num">{paid.length}</span>
          </div>
          <div className="stat">
            <span className="small muted">已付款金額</span>
            <span className="num">{money(paid.reduce((s, o) => s + o.amount, 0))}</span>
          </div>
          <div className="stat">
            <span className="small muted">待查核</span>
            <span className="num" style={{ color: issues.length ? 'var(--danger-fg)' : undefined }}>{issues.length}</span>
          </div>
        </div>
      </section>

      <div className="page-head">
        <h2>全站訂單</h2>
        <label className="field" style={{ flexDirection: 'row', alignItems: 'center' }}>
          狀態
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">全部</option>
            <option value="pending">待付款</option>
            <option value="paid">已付款</option>
            <option value="expired">已逾時</option>
          </select>
        </label>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>訂單編號</th>
              <th>活動</th>
              <th>會員</th>
              <th style={{ textAlign: 'right' }}>金額</th>
              <th>訂單狀態</th>
              <th>金流回傳</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.id}>
                <td className="num">{o.id}</td>
                <td>{o.event}</td>
                <td>{o.member}</td>
                <td className="num" style={{ textAlign: 'right' }}>{money(o.amount)}</td>
                <td>
                  <Badge tone={ORDER_STATUS[o.status].tone}>{o.status === 'paid' ? '已付款' : ORDER_STATUS[o.status].label}</Badge>
                </td>
                <td>{o.gateway.includes('待查') ? <Badge tone="danger">{o.gateway}</Badge> : o.gateway}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="panel stack" aria-labelledby="refund-rule-title">
        <h2 id="refund-rule-title">平台統一退費規則</h2>
        <p className="small muted">主辦方設定活動時只能套用這份規則，再加上補充說明。比例為範例，待團隊確認。</p>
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
  );
}
