const events = [];
function C(value) { events.push("C" + value); this.value = value; }
function D(value) { events.push("D" + value); this.value = value; }
const first = new C(1);
const second = new C(2);
console.log(first.value, second.value);
const mixedFirst = new C(3);
const mixedSecond = new D(4);
console.log(mixedFirst.value, mixedSecond.value);
const only = new C(5);
console.log(only.value);
const patternFirst = new C(6);
const { value: patternValue } = new C(7);
console.log(patternFirst.value, patternValue);
const firstUnused = new C(8);
const secondUnused = new C(9);
const last = 10;
console.log(last);
console.log(events.join("|"));
