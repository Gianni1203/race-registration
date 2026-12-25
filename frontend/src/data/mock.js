// 示意資料：後端 API 完成前先用這份資料把畫面跑起來。
// 活動、價格、人名都是假的；退費比例是範例，正式數字以平台統一規則為準（M03）。

const now = Date.now();
const day = 24 * 60 * 60 * 1000;
const iso = (ms) => new Date(ms).toISOString();
// 活動日期統一設在早上 6 點開跑
const race = (ms) => {
  const d = new Date(ms);
  d.setHours(6, 0, 0, 0);
  return d.toISOString();
};

export const CITIES = ['台北市', '新北市', '桃園市', '台中市', '台南市', '高雄市', '花蓮縣'];
export const DISTANCES = ['全馬', '半馬', '其他'];
export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

// 平台統一的分段退費規則（範例數字，待團隊確認）
export const REFUND_RULES = [
  { minDays: 60, rate: 0.9, label: '活動日前 60 天以上' },
  { minDays: 30, rate: 0.7, label: '活動日前 30～59 天' },
  { minDays: 14, rate: 0.5, label: '活動日前 14～29 天' },
  { minDays: 0, rate: 0, label: '活動日前 13 天內' },
];

export const events = [
  {
    id: 'e1',
    cover: 'taoyuan', // 對應 src/assets/images/taoyuan.*
    name: '2027 桃園埤塘春季路跑',
    organizer: '桃園市路跑協會',
    city: '桃園市',
    address: '桃園市大園區 青埔運動公園 南側廣場',
    eventDate: race(now + 80 * day),
    regStart: iso(now - 10 * day),
    regEnd: iso(now + 40 * day),
    earlyBirdEnd: iso(now + 5 * day),
    summary: '沿著埤塘與青埔綠地跑一圈，平坦路線，適合挑戰個人最佳成績。',
    rules:
      '參賽者須年滿 16 歲，全馬組須年滿 18 歲。報名即表示同意主辦單位將個人資料用於保險投保與賽事聯繫。比賽當天如遇颱風等不可抗力因素，依主辦單位公告辦理。',
    status: 'published',
    groups: [
      { id: 'g1', name: '半程馬拉松 21K', distance: '半馬', km: 21.0975, earlyPrice: 1100, price: 1300, quota: 1500, reserved: 22, sold: 1350, minAge: 16, kit: ['號碼布', '晶片', '完賽獎牌', '機能衫'] },
      { id: 'g2', name: '健康跑 10K', distance: '其他', km: 10, earlyPrice: 800, price: 950, quota: 2000, reserved: 0, sold: 2000, minAge: 12, kit: ['號碼布', '晶片', '機能衫'] },
    ],
  },
  {
    id: 'e2',
    cover: 'taichung', // 對應 src/assets/images/taichung.*
    name: '2027 台中花博城市馬拉松',
    organizer: '台中運動推廣基金會',
    city: '台中市',
    address: '台中市后里區 后里森林園區',
    eventDate: race(now + 115 * day),
    regStart: iso(now - 2 * day),
    regEnd: iso(now + 60 * day),
    earlyBirdEnd: iso(now + 20 * day),
    summary: '全馬與半馬同場，途經花博園區與后豐鐵馬道。',
    rules: '全馬組須年滿 18 歲，關門時間 6 小時。半馬組關門時間 3 小時 30 分。',
    status: 'published',
    groups: [
      { id: 'g3', name: '全程馬拉松 42K', distance: '全馬', km: 42.195, earlyPrice: 1500, price: 1800, quota: 3000, reserved: 41, sold: 1820, minAge: 18, kit: ['號碼布', '晶片', '完賽獎牌', '機能衫', '毛巾'] },
      { id: 'g4', name: '半程馬拉松 21K', distance: '半馬', km: 21.0975, earlyPrice: 1200, price: 1400, quota: 3000, reserved: 18, sold: 2410, minAge: 16, kit: ['號碼布', '晶片', '完賽獎牌', '機能衫'] },
    ],
  },
  {
    id: 'e5',
    cover: 'kaohsiung', // 對應 src/assets/images/kaohsiung.*
    name: '2027 高雄港灣城市路跑',
    organizer: '高雄港都運動協會',
    city: '高雄市',
    address: '高雄市鹽埕區 駁二藝術特區 蓬萊倉庫前',
    eventDate: race(now + 95 * day),
    regStart: iso(now - 5 * day),
    regEnd: iso(now + 50 * day),
    earlyBirdEnd: iso(now + 10 * day),
    summary: '從駁二出發，沿愛河與港灣折返，清晨海風路線。',
    rules: '參賽者須年滿 16 歲，全馬組須年滿 18 歲。報名即表示同意主辦單位將個人資料用於保險投保與賽事聯繫。',
    status: 'published',
    groups: [
      { id: 'g7', name: '全程馬拉松 42K', distance: '全馬', km: 42.195, earlyPrice: 1400, price: 1700, quota: 2000, reserved: 6, sold: 1987, minAge: 18, kit: ['號碼布', '晶片', '完賽獎牌', '機能衫'] },
      { id: 'g8', name: '半程馬拉松 21K', distance: '半馬', km: 21.0975, earlyPrice: 1100, price: 1300, quota: 2500, reserved: 12, sold: 1640, minAge: 16, kit: ['號碼布', '晶片', '完賽獎牌', '機能衫'] },
    ],
  },
  {
    id: 'e3',
    cover: 'hualien', // 對應 src/assets/images/hualien.*
    name: '2027 花蓮太平洋縱谷路跑',
    organizer: '花蓮縱谷運動協會',
    city: '花蓮縣',
    address: '花蓮縣鳳林鎮 林田山林業文化園區',
    eventDate: race(now + 150 * day),
    regStart: iso(now + 12 * day),
    regEnd: iso(now + 90 * day),
    earlyBirdEnd: iso(now + 30 * day),
    summary: '縱谷稻田景觀路線，海拔起伏約 120 公尺。',
    rules: '參賽者須年滿 16 歲。',
    status: 'published',
    groups: [
      { id: 'g5', name: '半程馬拉松 21K', distance: '半馬', km: 21.0975, earlyPrice: 1000, price: 1200, quota: 1200, reserved: 0, sold: 0, minAge: 16, kit: ['號碼布', '晶片', '完賽獎牌'] },
    ],
  },
  {
    id: 'e4',
    cover: 'taipei', // 對應 src/assets/images/taipei.*
    name: '2027 台北河濱冬季路跑',
    organizer: '台北河濱跑者聯盟',
    city: '台北市',
    address: '台北市中正區 華中河濱公園',
    eventDate: race(now + 20 * day),
    regStart: iso(now - 70 * day),
    regEnd: iso(now - 5 * day),
    earlyBirdEnd: iso(now - 40 * day),
    summary: '沿新店溪河濱自行車道折返，冬季清晨開跑。',
    rules: '參賽者須年滿 12 歲。',
    status: 'published',
    groups: [
      { id: 'g6', name: '健康跑 10K', distance: '其他', km: 10, earlyPrice: 700, price: 850, quota: 2500, reserved: 0, sold: 2388, minAge: 12, kit: ['號碼布', '晶片'] },
    ],
  },
];

// 目前登入的報名者（示意）
export const currentUser = {
  id: 'u1',
  name: '王小明',
  email: 'runner@example.com',
  phone: '0912-345-678',
  birthday: '1990-05-12',
  gender: '男',
  emailVerified: true,
  organizer: { type: '個人', name: '王小明', contactEmail: 'runner@example.com', contactPhone: '0912-345-678' },
};

export const orders = [
  {
    id: 'RR-20270114-0001',
    eventId: 'e1',
    groupId: 'g1',
    status: 'paid', // pending | paid | expired | cancelled | refunded
    priceType: '早鳥價',
    amount: 1100,
    createdAt: iso(now - 3 * day),
    expiresAt: iso(now - 3 * day + 10 * 60 * 1000),
    paidAt: iso(now - 3 * day + 4 * 60 * 1000),
    bib: 'H0128',
    participant: { name: '王小明', size: 'M' },
    ticketId: 't1',
  },
  {
    id: 'RR-20270117-0042',
    eventId: 'e2',
    groupId: 'g3',
    status: 'pending',
    priceType: '早鳥價',
    amount: 1500,
    createdAt: iso(now - 2 * 60 * 1000),
    expiresAt: iso(now + 8 * 60 * 1000),
    participant: { name: '王小明', size: 'M' },
  },
  {
    id: 'RR-20261230-0310',
    eventId: 'e4',
    groupId: 'g6',
    status: 'expired',
    priceType: '一般價',
    amount: 850,
    createdAt: iso(now - 30 * day),
    expiresAt: iso(now - 30 * day + 10 * 60 * 1000),
    participant: { name: '王小明', size: 'M' },
  },
];

export const tickets = [
  { id: 't1', orderId: 'RR-20270114-0001', checkedInAt: null },
];

// 主辦方：自己的活動（含草稿）
export const organizerEvents = [
  { id: 'e1', name: '2027 桃園埤塘春季路跑', status: 'published', eventDate: events[0].eventDate },
  { id: 'd1', name: '2027 秋季夜跑（草稿）', status: 'draft', eventDate: race(now + 240 * day) },
  { id: 'd2', name: '2027 親子趣味跑（草稿）', status: 'draft', eventDate: null },
  { id: 'x1', name: '2026 桃園冬至路跑', status: 'unpublished', eventDate: iso(now - 30 * day) },
];

// 主辦方：參賽名單
export const participants = [
  { bib: 'H0001', name: '陳怡君', phone: '0921-111-222', idNo: 'A2****3456', group: '半程馬拉松 21K', size: 'S', checkedInAt: null },
  { bib: 'H0002', name: '林志豪', phone: '0933-222-333', idNo: 'F1****7788', group: '半程馬拉松 21K', size: 'L', checkedInAt: null },
  { bib: 'H0128', name: '王小明', phone: '0912-345-678', idNo: 'H1****2345', group: '半程馬拉松 21K', size: 'M', checkedInAt: null },
  { bib: 'T0015', name: '張雅婷', phone: '0955-666-777', idNo: 'B2****9012', group: '健康跑 10K', size: 'M', checkedInAt: iso(now - 30 * 60 * 1000) },
  { bib: 'T0016', name: '黃建宏', phone: '0966-777-888', idNo: 'E1****3344', group: '健康跑 10K', size: 'XL', checkedInAt: null },
];

// 平台管理員：會員
export const members = [
  { id: 'u1', name: '王小明', email: 'runner@example.com', organizer: true, status: 'active', joinedAt: '2026-10-02' },
  { id: 'u2', name: '陳怡君', email: 'yijun@example.com', organizer: false, status: 'active', joinedAt: '2026-11-15' },
  { id: 'u3', name: '桃園市路跑協會', email: 'tyrun@example.com', organizer: true, status: 'active', joinedAt: '2026-09-20' },
  { id: 'u4', name: '林志豪', email: 'zhihao@example.com', organizer: false, status: 'disabled', joinedAt: '2026-12-01' },
];

// 平台管理員：全站訂單
export const allOrders = [
  { id: 'RR-20270114-0001', event: '2027 桃園埤塘春季路跑', member: '王小明', amount: 1100, status: 'paid', gateway: '已確認' },
  { id: 'RR-20270117-0042', event: '2027 台中花博城市馬拉松', member: '王小明', amount: 1500, status: 'pending', gateway: '等待付款' },
  { id: 'RR-20270116-0018', event: '2027 台中花博城市馬拉松', member: '陳怡君', amount: 1200, status: 'paid', gateway: '已確認' },
  { id: 'RR-20270110-0007', event: '2027 桃園埤塘春季路跑', member: '林志豪', amount: 1300, status: 'paid', gateway: '金額不符，待查' },
  { id: 'RR-20261230-0310', event: '2027 台北河濱冬季路跑', member: '王小明', amount: 850, status: 'expired', gateway: '未付款' },
];
