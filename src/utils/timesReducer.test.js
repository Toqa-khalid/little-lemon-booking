import { initializeTimes, isPastSlot, timesReducer, todayISO } from './timesReducer';
import { fetchAPI } from './api';

// Freeze the clock at noon so results don't depend on when the tests run.
beforeEach(() => {
  jest.useFakeTimers('modern');
  jest.setSystemTime(new Date('2027-01-10T12:00:00'));
});
afterEach(() => jest.useRealTimers());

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

test('past times for today are hidden', () => {
  jest.setSystemTime(new Date('2027-01-10T19:10:00'));
  const { times } = initializeTimes();
  expect(times.every((t) => t > '19:10')).toBe(true);
  expect(times).toEqual(fetchAPI(new Date('2027-01-10')).filter((t) => t > '19:10'));
});

test('isPastSlot compares date and time with now', () => {
  const now = new Date('2027-01-10T19:10:00');
  expect(isPastSlot('2027-01-10', '19:00', now)).toBe(true);
  expect(isPastSlot('2027-01-10', '19:30', now)).toBe(false);
  expect(isPastSlot('2027-01-09', '22:00', now)).toBe(true);
  expect(isPastSlot('2027-01-11', '17:00', now)).toBe(false);
});
