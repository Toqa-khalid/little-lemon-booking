import { initializeTimes, timesReducer, todayISO } from './timesReducer';
import { fetchAPI } from './api';

test('initializeTimes returns the available slots for today', () => {
  const state = initializeTimes();
  expect(state.date).toBe(todayISO());
  expect(state.times).toEqual(fetchAPI(new Date(todayISO())));
  expect(state.booked).toEqual([]);
});

test('DATE_CHANGED loads the slots for the new date', () => {
  const next = timesReducer(initializeTimes(), { type: 'DATE_CHANGED', date: '2027-01-15' });
  expect(next.times).toEqual(fetchAPI(new Date('2027-01-15')));
  expect(next.times.length).toBeGreaterThan(0);
});

test('a booked slot stays unavailable after switching dates and back', () => {
  let state = timesReducer(initializeTimes(), { type: 'DATE_CHANGED', date: '2027-01-15' });
  const time = state.times[0];
  state = timesReducer(state, { type: 'TIME_BOOKED', date: '2027-01-15', time });
  expect(state.times).not.toContain(time);
  state = timesReducer(state, { type: 'DATE_CHANGED', date: '2027-01-16' });
  state = timesReducer(state, { type: 'DATE_CHANGED', date: '2027-01-15' });
  expect(state.times).not.toContain(time);
});

test('the same date always returns the same slots', () => {
  expect(fetchAPI(new Date('2027-03-03'))).toEqual(fetchAPI(new Date('2027-03-03')));
});
