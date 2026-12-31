<div align="center">

# 🍋 Little Lemon — Table Booking

**A table reservation page for *Little Lemon*, a Mediterranean restaurant, built with React.**
It shows the available times for each date, checks every field before submitting, works with screen readers, and is fully tested.

[![CI](https://github.com/Toqa-khalid/little-lemon-booking/actions/workflows/ci.yml/badge.svg)](https://github.com/Toqa-khalid/little-lemon-booking/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![Testing Library](https://img.shields.io/badge/Testing_Library-Jest-C21325?logo=testinglibrary&logoColor=white)
![Tests](https://img.shields.io/badge/tests-15_passing-brightgreen)

**[🔗 Live Demo](https://toqa-khalid.github.io/little-lemon-booking/)**

<img src="screenshots/booking-form.png" alt="Little Lemon booking form" width="850" />

</div>

---

## ✨ Features

- **Times by date**: choosing a date loads that day's open times through a `useReducer` store. Times that already passed today are hidden, and a booked time disappears from the list and stays unavailable.
- **Validation**: checks the name, a Saudi mobile number (`05XXXXXXXX`), that the date isn't in the past, that a time is picked, and that there are 1–10 guests. Errors show next to each field and update while you type.
- **Accessible**: every field has a label, and errors are linked with `aria-invalid` and `aria-describedby` and announced with `role="alert"`. The whole form works from the keyboard.
- **Confirmation screen**: after booking you see a summary with a reference number instead of a browser `alert()`.
- **Arabic-first**: the page is right-to-left and works on desktop and mobile.
- **Tested**: 15 tests cover the reducer, the validation rules and full user flows. They run on every push through GitHub Actions.

## 📸 Screenshots

| Booking confirmed | Validation on mobile |
|---|---|
| <img src="screenshots/confirmation.png" alt="Booking confirmation" width="560" /> | <img src="screenshots/mobile-validation.png" alt="Mobile validation errors" width="200" /> |

## 🧠 How it works

```
App
├── useReducer(timesReducer)  ← available times + booked times (state)
├── BookingForm               ← controlled form, validation, a11y
│     └── dispatch({ type: 'DATE_CHANGED', date })
└── ConfirmedBooking          ← summary after a successful submit
        ↑
   submitForm() → submitAPI() → dispatch({ type: 'TIME_BOOKED', date, time })
```

| File | Responsibility |
|---|---|
| `src/utils/api.js` | Mock booking API. A seeded random generator always returns the same times for the same date. |
| `src/utils/timesReducer.js` | `initializeTimes` and `timesReducer` (`DATE_CHANGED`, `TIME_BOOKED`) |
| `src/utils/validate.js` | Pure validation function with no React code, so it's easy to unit-test |
| `src/components/BookingForm.js` | The controlled form and its error messages |
| `src/components/ConfirmedBooking.js` | Booking summary, with dates formatted through `Intl.DateTimeFormat` |

## 🧪 Tests

```bash
npm test
```

| Suite | What it covers |
|---|---|
| `timesReducer.test.js` | Initial times, changing the date, booked times staying unavailable, past times hidden, same times for the same date |
| `validate.test.js` | Required fields, Saudi phone format, past dates, guest limits |
| `App.test.js` | Rendering, errors on an empty submit, errors clearing while typing, full booking flow through to the confirmation |

## 🚀 Run locally

```bash
git clone https://github.com/Toqa-khalid/little-lemon-booking.git
cd little-lemon-booking
npm install
npm start        # http://localhost:3000
npm run build    # production build
```

## 🔗 Related

- **[Little Lemon — Django REST API](https://github.com/Toqa-khalid/littel-lemone--backend)**: the backend for the same restaurant (menu, bookings, authentication).

---

<div align="center">

Built by **[Toqa Khalid](https://github.com/Toqa-khalid)**

</div>
