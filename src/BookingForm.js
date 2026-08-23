import React, { useState } from 'react';
import './BookingForm.css';

function BookingForm() {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 1,
    occasion: 'Birthday'
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.date) newErrors.date = 'يرجى اختيار التاريخ';
    if (!formData.time) newErrors.time = 'يرجى اختيار الوقت';
    if (formData.guests < 1 || formData.guests > 10) {
      newErrors.guests = 'عدد الضيوف يجب أن يكون بين 1 و 10';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      alert('تم الحجز بنجاح!');
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-label="نموذج حجز طاولة">
      <div>
        <label htmlFor="date">التاريخ</label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />
        {errors.date && <span role="alert">{errors.date}</span>}
      </div>

      <div>
        <label htmlFor="time">الوقت</label>
        <select id="time" name="time" value={formData.time} onChange={handleChange}>
          <option value="">اختر الوقت</option>
          <option value="17:00">17:00</option>
          <option value="18:00">18:00</option>
          <option value="19:00">19:00</option>
          <option value="20:00">20:00</option>
        </select>
        {errors.time && <span role="alert">{errors.time}</span>}
      </div>

      <div>
        <label htmlFor="guests">عدد الضيوف</label>
        <input
          type="number"
          id="guests"
          name="guests"
          min="1"
          max="10"
          value={formData.guests}
          onChange={handleChange}
        />
        {errors.guests && <span role="alert">{errors.guests}</span>}
      </div>

      <div>
        <label htmlFor="occasion">المناسبة</label>
        <select id="occasion" name="occasion" value={formData.occasion} onChange={handleChange}>
          <option value="Birthday">عيد ميلاد</option>
          <option value="Anniversary">ذكرى سنوية</option>
        </select>
      </div>

      <button type="submit">احجز الآن</button>
    </form>
  );
}

export default BookingForm;