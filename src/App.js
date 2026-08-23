import React from 'react';
import BookingForm from './BookingForm';

function App() {
  return (
    <div style={{ textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#211a16', marginTop: '2rem' }}>
        حجز طاولة - مطعم ليتل ليمون
      </h1>
      <BookingForm />
    </div>
  );
}

export default App;