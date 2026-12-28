console.log(JSON.stringify(observed()));
try { immutable(1); } catch (error) { console.log(error.name); }
console.log(multiple(1), multiple(2));
console.log(publicFactory.length, publicFactory.name, publicCounter(2));
console.log(reflected(), reflected());
