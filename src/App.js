import { useReducer, useState } from 'react';
import BookingForm from './components/BookingForm';
import ConfirmedBooking from './components/ConfirmedBooking';
import { initializeTimes, timesReducer, todayISO } from './utils/timesReducer';
import { submitAPI } from './utils/api';

const makeId = () => `LL-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

function App() {
  const [times, dispatch] = useReducer(timesReducer, undefined, initializeTimes);
  const [booking, setBooking] = useState(null);

  const submitForm = (data) => {
    if (submitAPI(data)) {
      dispatch({ type: 'TIME_BOOKED', date: data.date, time: data.time });
      setBooking({ ...data, id: makeId() });
    }
  };

  const newBooking = () => {
    // the new form starts on today's date, so show today's remaining slots
    dispatch({ type: 'DATE_CHANGED', date: todayISO() });
    setBooking(null);
  };

  return (
    <>
      <header className="page-header">
        <div className="mark" aria-hidden="true">🍋</div>
        <h1>حجز طاولة - مطعم Little Lemon</h1>
        <p>اختر الموعد المناسب لك وجهّزنا لك الطاولة</p>
      </header>
      {booking ? (
        <ConfirmedBooking booking={booking} onNewBooking={newBooking} />
      ) : (
        <BookingForm availableTimes={times.times} dispatch={dispatch} onSubmit={submitForm} />
      )}
    </>
  );
}

export default App;
