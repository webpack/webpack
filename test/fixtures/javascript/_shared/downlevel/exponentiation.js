const log = [];
const box = { value: 3 };
const of = (x) => { log.push(x); return x; };
let count = 2;
count **= 3; box[of("value")] **= of(2);
console.log(count, box.value, 2 ** 3 ** 2, (-2) ** 2, of(2) ** of(5), 2 ** -1, (count **= 2) + 1, log.join());
