var callable = [function () { return this.length; }];
console.log([...callable, 2][0]());
function tag() { return Array.isArray(this); }
var tagged = [tag];
console.log(([...tagged, 2][0])`value`);
var values = [4, 5];
console.log(++[...values, 2][1]);
var deleted = [4, 5];
console.log(delete [...deleted, 2][1]);
