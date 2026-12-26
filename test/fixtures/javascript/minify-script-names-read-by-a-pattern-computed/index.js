// The key names any global, so none is renamed.
var firstName = 1;
var key = "firstName";
var { [key]: read } = this;
console.log(read);
