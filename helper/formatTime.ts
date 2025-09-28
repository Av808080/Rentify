export function formatTime(miliseconds: number) {
  const difference = new Date().getTime() - miliseconds;
  const seconds = difference / 1000;
  if (seconds < 60) return persianNumber(seconds) + "ثانیه";
  const minutes = seconds / 60;
  if (minutes < 60) return persianNumber(minutes) + "دقیقه";
  const hours = minutes / 60;
  if (hours < 24) return persianNumber(hours) + "ساعت";
  const days = hours / 24;
  if (days < 30) return persianNumber(days) + "روز";
  const months = days / 30;
  if (months < 12) return persianNumber(months) + "ماه";
  const years = months / 12;
  return persianNumber(years) + "سال";
}
function persianNumber(number: number) {
  return Math.round(number).toLocaleString("fa-IR") + " ";
}
