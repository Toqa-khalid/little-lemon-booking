import { validateBooking } from './validate';
import { todayISO } from './timesReducer';

beforeEach(() => {
  jest.useFakeTimers('modern');
  jest.setSystemTime(new Date('2027-01-10T12:00:00'));
});
afterEach(() => jest.useRealTimers());

const valid = () => ({ name: 'منيرة', phone: '0512345678', date: todayISO(), time: '19:00', guests: 2 });

test('a complete booking has no errors', () => {
  expect(validateBooking(valid())).toEqual({});
});

test('requires name, valid Saudi phone, date and time', () => {
  const e = validateBooking({ name: ' ', phone: '12345', date: '', time: '', guests: 2 });
  expect(Object.keys(e).sort()).toEqual(['date', 'name', 'phone', 'time']);
});

test('rejects past dates', () => {
  expect(validateBooking({ ...valid(), date: '2020-01-01' }).date).toBeDefined();
});

test('guests must be a whole number between 1 and 10', () => {
  expect(validateBooking({ ...valid(), guests: 0 }).guests).toBeDefined();
  expect(validateBooking({ ...valid(), guests: 11 }).guests).toBeDefined();
  expect(validateBooking({ ...valid(), guests: 2.5 }).guests).toBeDefined();
  expect(validateBooking({ ...valid(), guests: '10' }).guests).toBeUndefined();
});

test('rejects a time that already passed today', () => {
  jest.setSystemTime(new Date('2027-01-10T19:30:00'));
  expect(validateBooking(valid()).time).toBeDefined();
});
