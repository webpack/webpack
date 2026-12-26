const x = () => (console.log("x"), 1);
const y = () => (console.log("y"), 0);
console.log(x() || true || y());
console.log((x() || true) && y());
console.log((y() || true) && x());
console.log((x() || false) && y());
console.log((y() || false) && x());
if (x() || true) y();
if (x() && true) y();
