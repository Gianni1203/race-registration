import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { orders, SIZES } from '../data/mock.js';
import { currentPrice, findEvent, groupStatus, money, remaining } from '../lib/format.js';
import { useAuth } from '../context/AuthContext.jsx';
import { BackLink, EmptyState } from '../components/ui.jsx';

const REQUIRED = {
  name: '請填寫姓名',
  idNo: '請填寫身分證字號',
  birthday: '請選擇生日',
  phone: '請填寫手機號碼',
  emergencyName: '請填寫緊急聯絡人姓名',
  emergencyPhone: '請填寫緊急聯絡人電話',
  address: '請填寫物資寄送地址',
};

// W04 報名表單（M04 故事 1–8、11–14）
export default function Register() {
  const { eventId } = useParams();
  const [params] = useSearchParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const event = findEvent(eventId);

  const openGroups = event ? event.groups.filter((g) => groupStatus(event, g).key === 'open') : [];
  const [groupId, setGroupId] = useState(params.get('group') ?? openGroups[0]?.id ?? '');
  const [form, setForm] = useState({
    name: user?.name ?? '',
    idNo: '',
    birthday: user?.birthday ?? '',
    gender: user?.gender ?? '男',
    phone: user?.phone ?? '',
    email: user?.email ?? '',
    emergencyName: '',
    emergencyPhone: '',
    size: 'M',
    address: '',
  });
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1); // 1 填資料 2 確認送出

  if (!event) return <div className="page"><EmptyState title="找不到這場活動"><Link to="/">回活動列表</Link></EmptyState></div>;

  // M04 故事 13：同一人同一場活動只能報一個組別
  const existing = orders.find((o) => o.eventId === event.id && ['pending', 'paid'].includes(o.status));
  if (existing) {
    return (
      <div className="page" style={{ maxWidth: 720 }}>
        <BackLink to={`/events/${event.id}`}>回活動詳情</BackLink>
        <h1>你已經報名過這場活動</h1>
        {/* M04 故事 14：已有未付款訂單時提示先繳費或取消 */}
        {existing.status === 'pending' ? (
          <p className="notice warn">你有一筆待付款的報名。請先完成付款，或取消後再重新報名。</p>
        ) : (
          <p className="notice">同一場活動每人只能報名一個組別。想換組別，請先取消原本的報名再重新報名。</p>
        )}
        <div className="row">
          {existing.status === 'pending' && (
            <Link className="btn btn-primary" to={`/orders/${existing.id}/pay`}>
              前往付款
            </Link>
          )}
          <Link className="btn btn-quiet" to="/member/registrations">
            看我的報名紀錄
          </Link>
        </div>
      </div>
    );
  }

  const group = event.groups.find((g) => g.id === groupId);
  const price = group ? currentPrice(event, group) : null;
  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  // M04 故事 12（系統）：驗證必填與格式
  function validate() {
    const er = {};
    if (!group) er.group = '請選擇組別';
    Object.entries(REQUIRED).forEach(([k, msg]) => {
      if (!form[k].trim()) er[k] = msg;
    });
    if (form.idNo && !/^[A-Z][12]\d{8}$/i.test(form.idNo.trim())) er.idNo = '身分證字號格式不正確，例如 A123456789';
    if (form.phone && !/^09\d{2}-?\d{3}-?\d{3}$/.test(form.phone.trim())) er.phone = '手機號碼格式不正確，例如 0912-345-678';
    if (group && form.birthday) {
      const age = (new Date(event.eventDate) - new Date(form.birthday)) / (365.25 * 24 * 3600 * 1000);
      if (age < group.minAge) er.birthday = `這個組別須在活動當天年滿 ${group.minAge} 歲`;
    }
    if (!agreed) er.agreed = '請閱讀並同意活動規章與免責聲明';
    setErrors(er);
    return Object.keys(er).length === 0;
  }

  // M04 故事 8：送出報名，取得名額後產生待付款訂單（保留 10 分鐘）
  function submit() {
    const id = `RR-${Date.now()}`;
    orders.push({
      id,
      eventId: event.id,
      groupId: group.id,
      status: 'pending',
      priceType: price.type,
      amount: price.amount,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
      participant: { name: form.name, size: form.size },
    });
    group.reserved += 1;
    navigate(`/orders/${id}/pay`);
  }

  const field = (key, label, props = {}) => (
    <label className={`field${errors[key] ? ' invalid' : ''}${props.full ? ' full' : ''}`}>
      {label}
      <input value={form[key]} onChange={set(key)} aria-invalid={!!errors[key]} {...props.input} />
      {errors[key] && <span className="error">{errors[key]}</span>}
    </label>
  );

  return (
    <div className="page">
      <BackLink to={`/events/${event.id}`}>回活動詳情</BackLink>
      <div className="stack" style={{ gap: 6 }}>
        <h1>報名 {event.name}</h1>
        <p className="muted">同一場活動每人只能報名一個組別。</p>
      </div>
      <ol className="steps" aria-label="報名步驟">
        <li className={step === 1 ? 'current' : 'done'}>選組別、填資料</li>
        <li className={step === 2 ? 'current' : ''}>確認送出</li>
        <li>付款（10 分鐘內）</li>
      </ol>

      {step === 1 ? (
        <form
          className="split"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (validate()) {
              setStep(2);
              window.scrollTo(0, 0);
            }
          }}
        >
          <div className="main stack" style={{ gap: 20 }}>
            <fieldset className="stack">
              <legend>組別</legend>
              {event.groups.map((g) => {
                const gs = groupStatus(event, g);
                const p = currentPrice(event, g);
                return (
                  <label className="choice" key={g.id}>
                    <input
                      type="radio"
                      name="group"
                      value={g.id}
                      checked={groupId === g.id}
                      disabled={gs.key !== 'open'}
                      onChange={() => setGroupId(g.id)}
                    />
                    <span style={{ flex: 1 }}>
                      <strong>{g.name}</strong>
                      <span className="small muted">　{gs.key === 'open' ? `${p.type} ${money(p.amount)}・剩 ${remaining(g)} 名` : gs.label}</span>
                    </span>
                  </label>
                );
              })}
              {errors.group && <span className="error small">{errors.group}</span>}
            </fieldset>

            <fieldset>
              <legend>參賽資料</legend>
              <div className="grid-fields">
                {field('name', '姓名 *', { input: { autoComplete: 'name' } })}
                {field('idNo', '身分證字號 *', { input: { placeholder: 'A123456789' } })}
                {field('birthday', '生日 *', { input: { type: 'date' } })}
                <label className="field">
                  性別 *
                  <select value={form.gender} onChange={set('gender')}>
                    <option>男</option>
                    <option>女</option>
                  </select>
                </label>
                {field('phone', '手機 *', { input: { type: 'tel', autoComplete: 'tel', placeholder: '0912-345-678' } })}
                {field('email', '電子信箱', { input: { type: 'email', autoComplete: 'email' } })}
              </div>
            </fieldset>

            <fieldset>
              <legend>緊急聯絡人</legend>
              <div className="grid-fields">
                {field('emergencyName', '姓名 *')}
                {field('emergencyPhone', '電話 *', { input: { type: 'tel' } })}
              </div>
            </fieldset>

            <fieldset>
              <legend>物資尺寸與寄送</legend>
              <div className="grid-fields">
                <label className="field">
                  衣服尺寸 *
                  <select value={form.size} onChange={set('size')}>
                    {SIZES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                {field('address', '物資寄送地址 *', { full: true, input: { autoComplete: 'street-address', placeholder: '縣市、區、路名、門牌' } })}
              </div>
            </fieldset>

            <div className="panel stack">
              <h2>活動規章與免責聲明</h2>
              <p className="small" style={{ maxWidth: '42em' }}>{event.rules}</p>
              <label className="check">
                <input type="checkbox" checked={agreed} onChange={(e) => (setAgreed(e.target.checked), setErrors((er) => ({ ...er, agreed: undefined })))} />
                <span>我已閱讀並同意活動規章與免責聲明</span>
              </label>
              {errors.agreed && <span className="error small">{errors.agreed}</span>}
            </div>
          </div>

          <aside className="side panel stack">
            <h2>費用</h2>
            <dl className="kv">
              <dt>組別</dt>
              <dd>{group?.name ?? '尚未選擇'}</dd>
              <dt>價格方案</dt>
              <dd>{price?.type ?? '—'}</dd>
              <dt className="total">應付金額</dt>
              <dd className="total num">{price ? money(price.amount) : '—'}</dd>
            </dl>
            {Object.values(errors).some(Boolean) && <p className="notice danger small">有欄位需要修正，請看標紅的地方。</p>}
            <button className="btn btn-primary btn-block" type="submit">
              下一步：確認資料
            </button>
          </aside>
        </form>
      ) : (
        <div className="split">
          <div className="main panel stack">
            <h2>確認報名資料</h2>
            <dl className="kv">
              <dt>活動</dt>
              <dd>{event.name}</dd>
              <dt>組別</dt>
              <dd>{group.name}</dd>
              <dt>姓名</dt>
              <dd>{form.name}</dd>
              <dt>身分證字號</dt>
              <dd>{form.idNo}</dd>
              <dt>生日／性別</dt>
              <dd>
                {form.birthday}／{form.gender}
              </dd>
              <dt>手機</dt>
              <dd>{form.phone}</dd>
              <dt>緊急聯絡人</dt>
              <dd>
                {form.emergencyName}（{form.emergencyPhone}）
              </dd>
              <dt>衣服尺寸</dt>
              <dd>{form.size}</dd>
              <dt>寄送地址</dt>
              <dd>{form.address}</dd>
            </dl>
            <p className="small muted">送出後就不能更改組別；付款前還可以修改個人資料。</p>
          </div>
          <aside className="side panel stack">
            <dl className="kv">
              <dt>{price.type}</dt>
              <dd className="num">{money(price.amount)}</dd>
            </dl>
            <button className="btn btn-primary btn-block" type="button" onClick={submit}>
              送出報名並保留名額
            </button>
            <button className="btn btn-quiet btn-block" type="button" onClick={() => setStep(1)}>
              回上一步修改
            </button>
            <p className="small muted">送出後名額為你保留 10 分鐘，請在時間內完成付款。</p>
          </aside>
        </div>
      )}
    </div>
  );
}
