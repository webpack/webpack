console.log("identity", ((value) => value)(true).length);
console.log("identity false", ((value) => value)(false).length);
console.log("constant", (() => true)(0).length);
console.log("constant false", (() => false)(0).length);
console.log("negative", (() => -1)(0).length);
console.log("negative zero", (() => -0)(0).length);
console.log("optional", ((value) => value)(true)?.length);
console.log("exponent", ((value) => value)(true) ** 2);
