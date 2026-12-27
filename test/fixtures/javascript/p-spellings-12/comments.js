/*! retained variable scalar owner */
var scalar = (value) => (/* retained body */ value ? 1 : 2);
console.log(scalar(0), scalar(1));
var normal = (value) => value + 3;
console.log(normal(2));
