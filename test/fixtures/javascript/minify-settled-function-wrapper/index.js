var events = [];
Function.prototype.toString = function () {
	events.push(typeof this);
	return "function";
};
var a = 1;
a++;
(function () {} || a || 3).toString();
console.log(a);
var c = 0;
c += 1;
(function () {
	c = 1 + c;
} || 9).toString();
console.log(c, events.join("|"));

function unknown(flag) {
	(flag || function () {}).toString();
}
unknown(0);

a++;
(/*! lead */ function () { /*! body */ } || a).toString();
/*! edge */ console.log(a);
