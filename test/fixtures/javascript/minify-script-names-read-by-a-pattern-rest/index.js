// The rest reads every global, so none is renamed.
var firstName = 1;
var { firstName: read, ...others } = this;
console.log(read, others.secondName);
var secondName = 2;
