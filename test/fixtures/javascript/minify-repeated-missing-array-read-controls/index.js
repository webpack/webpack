function take(value) { console.log(typeof value); }
take([]["push"]);
take([]["push"]);
console.log([][0]);
console.log("barrier");
console.log([][0]);
var key = 0;
take([][key++]);
take([][key++]);
console.log(key);
