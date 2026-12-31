import { isPastSlot, todayISO } from './timesReducer';

export const MAX_GUESTS = 10;

export function validateBooking({ date, time, guests, name, phone }) {
  const errors = {};
  if (!name.trim()) errors.name = 'يرجى كتابة الاسم';
  if (!/^05\d{8}$/.test(phone.trim())) errors.phone = 'رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام';
  if (!date) errors.date = 'يرجى اختيار التاريخ';
  else if (date < todayISO()) errors.date = 'لا يمكن الحجز في تاريخ سابق';
  if (!time) errors.time = 'يرجى اختيار الوقت';
  else if (date && isPastSlot(date, time)) errors.time = 'هذا الوقت انتهى، اختر وقتاً لاحقاً';
  const g = Number(guests);
  if (!Number.isInteger(g) || g < 1 || g > MAX_GUESTS) {
    errors.guests = `عدد الضيوف يجب أن يكون بين 1 و ${MAX_GUESTS}`;
  }
  return errors;
}
