import { useState } from 'react';
import { MAX_GUESTS, validateBooking } from '../utils/validate';
import { todayISO } from '../utils/timesReducer';
import './BookingForm.css';

export const OCCASIONS = [
  { value: 'Birthday', label: 'عيد ميلاد' },
  { value: 'Anniversary', label: 'ذكرى سنوية' },
];

export const initialForm = {
  name: '',
  phone: '',
  date: todayISO(),
  time: '',
  guests: 1,
  occasion: 'Birthday',
};

function BookingForm({ availableTimes, dispatch, onSubmit }) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...formData, [name]: value };
    if (name === 'date') {
      next.time = '';
      dispatch({ type: 'DATE_CHANGED', date: value });
    }
    setFormData(next);
    // after the first submit, update errors live while typing
    if (submitted) setErrors(validateBooking(next));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const validationErrors = validateBooking(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      onSubmit({ ...formData, guests: Number(formData.guests) });
    }
  };

  const a11y = (name) => ({
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  const errorFor = (name) =>
    errors[name] && (
      <span id={`${name}-error`} role="alert">
        {errors[name]}
      </span>
    );

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="نموذج حجز طاولة">
      <p className="form-section">موعد الحجز</p>

      <div className="form-row">
        <div>
          <label htmlFor="date">التاريخ</label>
          <input
            type="date"
            id="date"
            name="date"
            min={todayISO()}
            value={formData.date}
            onChange={handleChange}
            {...a11y('date')}
          />
          {errorFor('date')}
        </div>

        <div>
          <label htmlFor="time">الوقت</label>
          <select id="time" name="time" value={formData.time} onChange={handleChange} {...a11y('time')}>
            <option value="">{availableTimes.length ? 'اختر الوقت' : 'لا توجد أوقات متاحة'}</option>
            {availableTimes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errorFor('time')}
        </div>
      </div>

      <div className="form-row">
        <div>
          <label htmlFor="guests">عدد الضيوف</label>
          <input
            type="number"
            id="guests"
            name="guests"
            min="1"
            max={MAX_GUESTS}
            value={formData.guests}
            onChange={handleChange}
            {...a11y('guests')}
          />
          {errorFor('guests')}
        </div>

        <div>
          <label htmlFor="occasion">المناسبة</label>
          <select id="occasion" name="occasion" value={formData.occasion} onChange={handleChange}>
            {OCCASIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="form-section">بيانات التواصل</p>

      <div>
        <label htmlFor="name">الاسم</label>
        <input id="name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} {...a11y('name')} />
        {errorFor('name')}
      </div>

      <div>
        <label htmlFor="phone">رقم الجوال</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="numeric"
          placeholder="05XXXXXXXX"
          autoComplete="tel"
          value={formData.phone}
          onChange={handleChange}
          {...a11y('phone')}
        />
        {errorFor('phone')}
      </div>

      <button type="submit">احجز الآن</button>
      <p className="hint">الإلغاء مجاني قبل الموعد بـ 24 ساعة</p>
    </form>
  );
}

export default BookingForm;
