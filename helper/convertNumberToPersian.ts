export function convertToPersianNumber(number: string | number) {
  return number.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
}
