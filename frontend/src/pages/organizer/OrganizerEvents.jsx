import { useState } from 'react';
import { Link } from 'react-router-dom';
import { organizerEvents } from '../../data/mock.js';
import { formatDate } from '../../lib/format.js';
import { Badge, PageHead } from '../../components/ui.jsx';

const STATUS = {
  draft: { label: '草稿', tone: 'muted' },
  published: { label: '已發布', tone: 'ok' },
  unpublished: { label: '已下架', tone: 'warn' },
  forced: { label: '平台強制下架', tone: 'danger' },
};

// W11 我的活動列表（M03 故事 1、4、M02 故事 8）
export default function OrganizerEvents() {
  const [list, setList] = useState(organizerEvents);
  const toggle = (id) =>
    setList((l) => l.map((e) => (e.id === id ? { ...e, status: e.status === 'published' ? 'unpublished' : 'published' } : e)));

  return (
    <div className="page">
      <PageHead title="我的活動" desc="草稿可以同時有好幾份，準備好再發布。">
        <Link className="btn btn-primary" to="/organizer/events/new">
          建立活動草稿
        </Link>
      </PageHead>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>活動名稱</th>
              <th>活動日期</th>
              <th>狀態</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {list.map((e) => (
              <tr key={e.id}>
                <td>
                  <strong>{e.name}</strong>
                </td>
                <td>{formatDate(e.eventDate)}</td>
                <td>
                  <Badge tone={STATUS[e.status].tone}>{STATUS[e.status].label}</Badge>
                </td>
                <td className="actions">
                  <div className="row" style={{ justifyContent: 'flex-end', gap: 8 }}>
                    <Link className="btn btn-quiet btn-sm" to={`/organizer/events/${e.id}/edit`}>
                      編輯
                    </Link>
                    {e.status === 'published' && (
                      <>
                        <Link className="btn btn-quiet btn-sm" to={`/organizer/events/${e.id}/participants`}>
                          參賽名單
                        </Link>
                        <Link className="btn btn-quiet btn-sm" to={`/organizer/events/${e.id}/checkin`}>
                          現場報到
                        </Link>
                        <Link className="btn btn-quiet btn-sm" to={`/events/${e.id}`}>
                          看前台頁面
                        </Link>
                      </>
                    )}
                    {e.status !== 'forced' && (
                      <button className="btn btn-outline btn-sm" type="button" onClick={() => toggle(e.id)}>
                        {e.status === 'published' ? '下架' : '發布'}
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small muted">被平台強制下架的活動，主辦方無法自行重新發布。</p>
    </div>
  );
}
