let p = "PAYLOADpayload0123456789PAYLOADpayload0123456789";
const other = "other";
export const a = () => p + other;
export const b = console.log(p);
p = "changed";
