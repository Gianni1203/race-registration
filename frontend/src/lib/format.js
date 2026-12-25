import { events, REFUND_RULES } from '../data/mock.js';

const WEEK = ['日', '一', '二', '三', '四', '五', '六'];

export function formatDate(value) {
  if (!value) return '未設定';
  const d = new Date(value);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}/${mm}/${dd}（${WEEK[d.getDay()]}）`;
}

export function formatDateTime(value) {
  if (!value) return '未設定';
  const d = new Date(value);
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return `${formatDate(value)} ${hh}:${mi}`;
}

export function shortDate(value) {
  const d = new Date(value);
  return `${d.getMonth() + 1}.${String(d.getDate()).padStart(2, '0')}`;
}

export function money(n) {
  return `NT$ ${n.toLocaleString('zh-TW')}`;
}

export function findEvent(id) {
  return events.find((e) => e.id === id);
}

export function findGroup(event, groupId) {
  return event?.groups.find((g) => g.id === groupId);
}

// M05：剩餘名額 = 組別上限 − 保留名額（已報名未繳費）− 已售名額
export function remaining(group) {
  return Math.max(0, group.quota - group.reserved - group.sold);
}

// M05：依取得名額的時間套用早鳥價或一般價
export function currentPrice(event, group, at = Date.now()) {
  const early = at <= new Date(event.earlyBirdEnd).getTime();
  return { type: early ? '早鳥價' : '一般價', amount: early ? group.earlyPrice : group.price };
}

// M02：活動狀態
export function eventStatus(event, at = Date.now()) {
  if (at > new Date(event.eventDate).getTime()) return { key: 'ended', label: '活動已結束', tone: 'muted' };
  if (at < new Date(event.regStart).getTime()) return { key: 'upcoming', label: '未開始', tone: 'warn' };
  if (at > new Date(event.regEnd).getTime()) return { key: 'closed', label: '報名已截止', tone: 'muted' };
  return { key: 'open', label: '報名中', tone: 'ok' };
}

export function groupStatus(event, group) {
  const s = eventStatus(event);
  if (s.key !== 'open') return s;
  if (remaining(group) === 0) return { key: 'full', label: '已額滿', tone: 'danger' };
  return s;
}

export const ORDER_STATUS = {
  pending: { label: '待付款', tone: 'warn' },
  paid: { label: '報名成功', tone: 'ok' },
  expired: { label: '已逾時', tone: 'muted' },
  cancelled: { label: '已取消', tone: 'muted' },
  refunded: { label: '已退款', tone: 'muted' },
};

// 待付款訂單過了付款期限就視為逾時（正式版由後端排程釋放名額，M05 故事 6）
export function effectiveStatus(order, at = Date.now()) {
  if (order.status === 'pending' && at > new Date(order.expiresAt).getTime()) return 'expired';
  return order.status;
}

// M06：依取消日期試算分段退款
export function refundQuote(event, amount, at = Date.now()) {
  const days = Math.floor((new Date(event.eventDate).getTime() - at) / (24 * 60 * 60 * 1000));
  const rule = REFUND_RULES.find((r) => days >= r.minDays) ?? REFUND_RULES[REFUND_RULES.length - 1];
  return { days, rule, refund: Math.round(amount * rule.rate) };
}
