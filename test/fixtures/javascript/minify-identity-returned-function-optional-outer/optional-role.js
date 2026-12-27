const forward = (value) => value;
var saved = forward((value) => value + 1)?.(1);
console.log(saved, 1 + forward((value) => value + 1)?.(1));
console.log(forward(() => eval)?.()("1 + 2"));
console.log(forward(() => ({ answer: 7 }))?.().answer);
