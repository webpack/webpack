console.log(Object.keys({ foo: "bar" })[0]);
console.log(Object.keys({ 2: true, 1: true })[0]);
console.log(Object.keys({ key: console.log("value") })[0]);
console.log((Object.keys({ key: true })[0] = "changed"));
