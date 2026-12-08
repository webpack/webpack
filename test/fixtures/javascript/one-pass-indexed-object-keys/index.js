console.log(Object.keys({ foo: "bar" })[0]);
console.log(Object.keys({ 2: true, 1: true })[0]);
console.log(Object.keys({ key: console.log("value") })[0]);
console.log((Object.keys({ key: true })[0] = "changed"));
console.log(Object.keys({ foo: "bar" })[2]);
console.log(Object.keys({})[0]);
Array.prototype[1] = "patched";
console.log(Object.keys({ foo: "bar" })[1]);
