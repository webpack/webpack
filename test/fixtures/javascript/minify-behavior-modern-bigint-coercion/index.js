const events = [];
const value = { [Symbol.toPrimitive](hint) { events.push(hint); return 2n; } };
console.log(value + 3n, value < 3, value == 2, 1_000n / 3n, -(2n ** 3n), ~0n);
try { console.log(value + 3); } catch (error) { console.log(error.name); }
try { console.log(+value); } catch (error) { console.log(error.name); }
const object = { [value]: 4 };
console.log(object["2"], events.join("|"));
console.log(Object.is(-0, -0), Object.is(0, -0), 1 / -0, 0xFF_FF);
