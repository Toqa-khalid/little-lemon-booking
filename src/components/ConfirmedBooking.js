import { OCCASIONS } from './BookingForm';

const labelOf = (value) => OCCASIONS.find((o) => o.value === value)?.label ?? value;

function formatDate(iso) {
  return new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${iso}T00:00:00`));
}

function ConfirmedBooking({ booking, onNewBooking }) {
  const rows = [
    ['الاسم', booking.name],
    ['التاريخ', formatDate(booking.date)],
    ['الوقت', booking.time],
    ['عدد الضيوف', booking.guests],
    ['المناسبة', labelOf(booking.occasion)],
  ];

  return (
    <section className="confirmed" aria-live="polite">
      <div className="check" aria-hidden="true">✓</div>
      <h2>تم الحجز بنجاح!</h2>
      <span className="ref">
        رقم الحجز: <strong dir="ltr">{booking.id}</strong>
      </span>
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <button type="button" onClick={onNewBooking}>
        حجز جديد
      </button>
    </section>
  );
}

export default ConfirmedBooking;
