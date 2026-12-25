import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CITIES, DISTANCES, events } from '../data/mock.js';
import { eventStatus, formatDate, shortDate } from '../lib/format.js';
import { Badge, EmptyState } from '../components/ui.jsx';
import Cover from '../components/Cover.jsx';

const PAGE_SIZE = 6;

// W01 首頁／活動列表（M02 故事 1–3、7–9）
export default function EventList() {
  const [keyword, setKeyword] = useState('');
  const [city, setCity] = useState('');
  const [date, setDate] = useState('');
  const [distance, setDistance] = useState('');
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState('asc');
  const [page, setPage] = useState(1);

  const list = useMemo(() => {
    const kw = keyword.trim();
    return events
      .filter((e) => !kw || e.name.includes(kw) || e.summary.includes(kw))
      .filter((e) => !city || e.city === city)
      .filter((e) => !date || new Date(e.eventDate) >= new Date(date))
      .filter((e) => !distance || e.groups.some((g) => g.distance === distance))
      .filter((e) => !status || eventStatus(e).key === status)
      .sort((a, b) => (sort === 'asc' ? 1 : -1) * (new Date(a.eventDate) - new Date(b.eventDate)));
  }, [keyword, city, date, distance, status, sort]);

  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const shown = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const reset = () => setPage(1);

  return (
    <>
      <Cover name="hero" className="hero" eager>
        <div className="container">
          <h1>找一場路跑</h1>
          <p>名額先為你保留 10 分鐘，再慢慢付款。</p>
        </div>
      </Cover>
      <div className="container">
        <div className="page" style={{ paddingTop: 0 }}>

      <form className="panel stack" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="field">
          關鍵字
          <input
            type="search"
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value);
              reset();
            }}
            placeholder="活動名稱或簡介，例如：桃園"
          />
        </label>
        <div className="filters">
          <label className="field">
            地區
            <select value={city} onChange={(e) => (setCity(e.target.value), reset())}>
              <option value="">全部縣市</option>
              {CITIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="field">
            活動日期（從這天起）
            <input type="date" value={date} onChange={(e) => (setDate(e.target.value), reset())} />
          </label>
          <label className="field">
            里程數
            <select value={distance} onChange={(e) => (setDistance(e.target.value), reset())}>
              <option value="">全部</option>
              {DISTANCES.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
          <label className="field">
            活動狀態
            <select value={status} onChange={(e) => (setStatus(e.target.value), reset())}>
              <option value="">全部</option>
              <option value="open">報名中</option>
              <option value="upcoming">未開始</option>
              <option value="closed">報名已截止</option>
              <option value="ended">活動已結束</option>
            </select>
          </label>
        </div>
      </form>

      <div className="page-head">
        <p className="small muted">共 {list.length} 場活動</p>
        <label className="field" style={{ flexDirection: 'row', alignItems: 'center' }}>
          排序
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="asc">活動日期：近到遠</option>
            <option value="desc">活動日期：遠到近</option>
          </select>
        </label>
      </div>

      {shown.length === 0 ? (
        <EmptyState title="沒有符合條件的活動">放寬篩選條件，或清除關鍵字再試一次。</EmptyState>
      ) : (
        <div className="event-list">
          {shown.map((e) => {
            const s = eventStatus(e);
            return (
              <article className="event-card" key={e.id}>
                <Cover name={e.cover} className="event-cover">
                  <span className="date">{shortDate(e.eventDate)}</span>
                </Cover>
                <div className="event-body">
                  <Badge tone={s.tone}>{s.label}</Badge>
                  <h3>
                    <Link to={`/events/${e.id}`}>{e.name}</Link>
                  </h3>
                  <p className="small muted">
                    {formatDate(e.eventDate)}｜{e.city}
                  </p>
                  <div className="row" style={{ gap: 6 }}>
                    {e.groups.map((g) => (
                      <span className="tag" key={g.id}>
                        {g.name}
                      </span>
                    ))}
                  </div>
                  <Link className={`btn ${s.key === 'open' ? 'btn-outline' : 'btn-quiet'}`} to={`/events/${e.id}`}>
                    查看活動
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {pages > 1 && (
        <nav className="pager" aria-label="分頁">
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button key={p} type="button" aria-current={p === page ? 'page' : undefined} onClick={() => setPage(p)}>
              {p}
            </button>
          ))}
        </nav>
      )}
        </div>
      </div>
    </>
  );
}
