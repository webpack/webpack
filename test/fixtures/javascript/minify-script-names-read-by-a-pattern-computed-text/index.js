// The key names any global, so none is renamed.
var firstName = 1;
var part = "first";
var { [part + "Name"]: read } = this;
console.log(read);
