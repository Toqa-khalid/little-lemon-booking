import { fetchAPI } from './api';

export const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

// state: { date, times, booked }
//   times  — slots shown for the selected date
//   booked — "date|time" keys already reserved in this session
const slotsFor = (date, booked) =>
  date ? fetchAPI(new Date(date)).filter((t) => !booked.includes(`${date}|${t}`)) : [];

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
