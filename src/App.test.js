import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

// Use tomorrow's date so there are always free times, whatever the hour.
const tomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const pickTomorrow = () => fireEvent.change(screen.getByLabelText('التاريخ'), { target: { value: tomorrow() } });

test('renders the booking form with available times', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /حجز طاولة/ })).toBeInTheDocument();
  expect(screen.getByRole('form', { name: 'نموذج حجز طاولة' })).toBeInTheDocument();
  pickTomorrow();
  const options = within(screen.getByLabelText('الوقت')).getAllByRole('option');
  expect(options.length).toBeGreaterThan(1);
});

test('shows validation errors when submitting an empty form', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'احجز الآن' }));
  expect(screen.getByText('يرجى كتابة الاسم')).toBeInTheDocument();
  expect(screen.getByText('يرجى اختيار الوقت')).toBeInTheDocument();
  expect(screen.getByLabelText('الاسم')).toHaveAttribute('aria-invalid', 'true');
});

test('errors update live after the first submit', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'احجز الآن' }));
  await userEvent.type(screen.getByLabelText('الاسم'), 'منيرة');
  expect(screen.queryByText('يرجى كتابة الاسم')).not.toBeInTheDocument();
});

test('a valid booking shows the confirmation, then allows a new booking', async () => {
  render(<App />);
  await userEvent.type(screen.getByLabelText('الاسم'), 'منيرة');
  await userEvent.type(screen.getByLabelText('رقم الجوال'), '0512345678');
  pickTomorrow();
  const select = screen.getByLabelText('الوقت');
  const time = within(select).getAllByRole('option')[1].value;
  await userEvent.selectOptions(select, time);
  await userEvent.click(screen.getByRole('button', { name: 'احجز الآن' }));

  const confirmation = screen.getByRole('heading', { name: 'تم الحجز بنجاح!' }).closest('section');
  expect(within(confirmation).getByText(time)).toBeInTheDocument();
  expect(within(confirmation).getByText('منيرة')).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'حجز جديد' }));
  pickTomorrow();
  // the booked time is no longer offered
  const remaining = within(screen.getByLabelText('الوقت')).getAllByRole('option').map((o) => o.value);
  expect(remaining).not.toContain(time);
});
