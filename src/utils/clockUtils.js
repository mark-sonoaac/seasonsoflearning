export const AUTO_CLOCKOUT_TIME = '18:00';

export function formatTime12(date) {
  let h = date.getHours(), m = date.getMinutes(), s = date.getSeconds();
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  const pad = n => String(n).padStart(2, '0');
  return `${h}:${pad(m)}:${pad(s)} ${ampm}`;
}

export function formatTimeShort(timeStr24) {
  if (!timeStr24) return '—';
  const [h24, m] = timeStr24.split(':').map(Number);
  const ampm = h24 >= 12 ? 'PM' : 'AM';
  const h = h24 % 12 || 12;
  return `${h}:${String(m).padStart(2, '0')} ${ampm}`;
}

export function calcHours(clockIn, clockOut) {
  if (!clockIn || !clockOut) return '—';
  const [h1, m1] = clockIn.split(':').map(Number);
  const [h2, m2] = clockOut.split(':').map(Number);
  const totalMins = (h2 * 60 + m2) - (h1 * 60 + m1);
  if (totalMins <= 0) return '—';
  const h = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  return `${h}h ${m}m`;
}

export function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

export function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function timeNowStr() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}
