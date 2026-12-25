import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { events, REFUND_RULES, SIZES } from '../../data/mock.js';
import { BackLink, PageHead } from '../../components/ui.jsx';

// datetime-local 要的是當地時間，先扣掉時區差再轉字串
const toLocal = (v) => {
  if (!v) return '';
  const d = new Date(v);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};
const blankGroup = () => ({ id: `n${Date.now()}`, name: '', distance: '半馬', quota: '', earlyPrice: '', price: '', minAge: 16, kit: '號碼布、晶片' });

// W12 活動與組別編輯（M03 故事 2、3、5–11）
export default function EventEditor() {
  const { eventId } = useParams();
  const source = events.find((e) => e.id === eventId);
  const [info, setInfo] = useState({
    name: source?.name ?? '',
    city: source?.city ?? '',
    address: source?.address ?? '',
    eventDate: toLocal(source?.eventDate),
    regStart: toLocal(source?.regStart),
    regEnd: toLocal(source?.regEnd),
    earlyBirdEnd: toLocal(source?.earlyBirdEnd),
    summary: source?.summary ?? '',
    rules: source?.rules ?? '',
    refundNote: '',
  });
  const [groups, setGroups] = useState(
    source ? source.groups.map((g) => ({ ...g, kit: g.kit.join('、') })) : [blankGroup()],
  );
  const [sizes, setSizes] = useState(['S', 'M', 'L', 'XL']);
  const [saved, setSaved] = useState('');

  const setI = (k) => (e) => setInfo({ ...info, [k]: e.target.value });
  const setG = (i, k) => (e) => setGroups(groups.map((g, idx) => (idx === i ? { ...g, [k]: e.target.value } : g)));

  return (
    <div className="page">
      <BackLink to="/organizer/events">回我的活動</BackLink>
      <PageHead title={source ? '編輯活動' : '建立活動草稿'} desc="先存成草稿，確認無誤再發布到前台。" />
      {saved && <p className="notice ok" role="status">{saved}</p>}

      <form
        className="stack"
        style={{ gap: 20 }}
        onSubmit={(e) => {
          e.preventDefault();
          setSaved('已儲存草稿');
        }}
      >
        <fieldset>
          <legend>活動資訊</legend>
          <div className="grid-fields">
            <label className="field full">
              活動名稱
              <input value={info.name} onChange={setI('name')} />
            </label>
            <label className="field">
              縣市
              <input value={info.city} onChange={setI('city')} />
            </label>
            <label className="field">
              詳細地址
              <input value={info.address} onChange={setI('address')} />
            </label>
            <label className="field">
              活動日期與時間
              <input type="datetime-local" value={info.eventDate} onChange={setI('eventDate')} />
            </label>
            <label className="field">
              早鳥截止
              <input type="datetime-local" value={info.earlyBirdEnd} onChange={setI('earlyBirdEnd')} />
            </label>
            <label className="field">
              報名開始
              <input type="datetime-local" value={info.regStart} onChange={setI('regStart')} />
            </label>
            <label className="field">
              報名截止
              <input type="datetime-local" value={info.regEnd} onChange={setI('regEnd')} />
            </label>
            <label className="field full">
              活動簡介
              <textarea value={info.summary} onChange={setI('summary')} />
            </label>
            <label className="field full">
              封面與活動圖片
              <input type="file" accept="image/*" multiple />
            </label>
          </div>
        </fieldset>

        <fieldset className="stack">
          <legend>組別</legend>
          {groups.map((g, i) => (
            <div key={g.id} className="panel" style={{ background: 'var(--ground)' }}>
              <div className="page-head" style={{ marginBottom: 12 }}>
                <h3>組別 {i + 1}</h3>
                {groups.length > 1 && (
                  <button className="btn btn-quiet btn-sm" type="button" onClick={() => setGroups(groups.filter((_, idx) => idx !== i))}>
                    刪除這個組別
                  </button>
                )}
              </div>
              <div className="grid-fields">
                <label className="field">
                  組別名稱
                  <input value={g.name} onChange={setG(i, 'name')} placeholder="例如：半程馬拉松 21K" />
                </label>
                <label className="field">
                  里程數
                  <select value={g.distance} onChange={setG(i, 'distance')}>
                    <option>全馬</option>
                    <option>半馬</option>
                    <option>其他</option>
                  </select>
                </label>
                <label className="field">
                  名額上限
                  <input type="number" min="1" value={g.quota} onChange={setG(i, 'quota')} />
                </label>
                <label className="field">
                  早鳥價（元）
                  <input type="number" min="0" value={g.earlyPrice} onChange={setG(i, 'earlyPrice')} />
                </label>
                <label className="field">
                  一般價（元）
                  <input type="number" min="0" value={g.price} onChange={setG(i, 'price')} />
                </label>
                <label className="field">
                  年齡限制（活動當天滿幾歲）
                  <input type="number" min="0" value={g.minAge} onChange={setG(i, 'minAge')} />
                  <span className="hint">系統會依報名者生日自動計算。</span>
                </label>
                <label className="field full">
                  包含物資（用頓號分隔）
                  <input value={g.kit} onChange={setG(i, 'kit')} />
                </label>
              </div>
            </div>
          ))}
          <div>
            <button className="btn btn-outline" type="button" onClick={() => setGroups([...groups, blankGroup()])}>
              新增組別
            </button>
          </div>
        </fieldset>

        <fieldset className="stack">
          <legend>物資尺寸</legend>
          <div className="row">
            {SIZES.map((s) => (
              <label key={s} className="choice" style={{ minHeight: 44 }}>
                <input
                  type="checkbox"
                  checked={sizes.includes(s)}
                  onChange={(e) => setSizes(e.target.checked ? [...sizes, s] : sizes.filter((x) => x !== s))}
                />
                {s}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="stack">
          <legend>規章與退費</legend>
          <label className="field">
            活動規章與免責聲明
            <textarea value={info.rules} onChange={setI('rules')} />
          </label>
          <div className="stack" style={{ gap: 6 }}>
            <span className="small muted">分段退費比例依平台統一規則：</span>
            <ul className="small" style={{ margin: 0 }}>
              {REFUND_RULES.map((r) => (
                <li key={r.label}>
                  {r.label}：{r.rate === 0 ? '不退費' : `退 ${r.rate * 100}%`}
                </li>
              ))}
            </ul>
          </div>
          <label className="field">
            退費補充說明（選填）
            <textarea value={info.refundNote} onChange={setI('refundNote')} />
          </label>
        </fieldset>

        <div className="row">
          <button className="btn btn-quiet" type="submit">
            儲存草稿
          </button>
          <button className="btn btn-primary" type="button" onClick={() => setSaved('已發布活動，報名者現在看得到這場活動。')}>
            發布活動
          </button>
        </div>
      </form>
    </div>
  );
}
