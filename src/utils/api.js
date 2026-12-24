// Mock booking API (mirrors the one provided in the Meta Front-End capstone).
// Available times are generated with a seeded random so each date always
// returns the same slots, which makes the UI predictable and testable.

const seededRandom = (seed) => {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return () => (s = (s * a) % m) / m;
};

const ALL_SLOTS = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30'];

export function fetchAPI(date) {
  const random = seededRandom(new Date(date).getDate());
  return ALL_SLOTS.filter(() => random() < 0.6);
}

export function submitAPI(formData) {
  return Boolean(formData && formData.date && formData.time);
}
