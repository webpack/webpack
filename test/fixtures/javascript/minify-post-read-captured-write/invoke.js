var snapshot = Object.create(null);
foo = snapshot;
var result = wrapper(7, 8);
console.log(result[0], result[1] === snapshot, wrapper.length);
console.log(savedMethods[0].name, savedMethods[0].length, savedMethods[0]());
try { new savedMethods[0](); } catch (error) { console.log(error.name); }
