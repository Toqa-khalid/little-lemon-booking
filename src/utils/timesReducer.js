import { fetchAPI } from './api';

export const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

// state: { date, times, booked }
//   times  — slots shown for the selected date
//   booked — "date|time" keys already reserved in this session
const pad = (n) => String(n).padStart(2, '0');

// A slot is in the past when it's today and its time has already gone by.
export const isPastSlot = (date, time, now = new Date()) => {
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  if (date !== today) return date < today;
  return time <= `${pad(now.getHours())}:${pad(now.getMinutes())}`;
};

const slotsFor = (date, booked) =>
  date
    ? fetchAPI(new Date(date)).filter((t) => !booked.includes(`${date}|${t}`) && !isPastSlot(date, t))
    : [];

export const initializeTimes = () => {
  const date = todayISO();
  return { date, times: slotsFor(date, []), booked: [] };
};

export function timesReducer(state, action) {
  switch (action.type) {
    case 'DATE_CHANGED':
      return { ...state, date: action.date, times: slotsFor(action.date, state.booked) };
    case 'TIME_BOOKED': {
      const booked = [...state.booked, `${action.date}|${action.time}`];
      return { ...state, booked, times: slotsFor(state.date, booked) };
    }
    default:
      return state;
  }
}
