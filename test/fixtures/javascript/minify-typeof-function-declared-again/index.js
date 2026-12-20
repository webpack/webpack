function plain() {}
var plain;
console.log(typeof plain);
function hoisted() {
	console.log(typeof inner);
	var inner;
	function inner() {}
}
hoisted();
function twice() {}
var twice;
var twice;
console.log(typeof twice);
function valued() {}
var valued = 1;
console.log(typeof valued);
function assigned() {}
var assigned;
assigned = "text";
console.log(typeof assigned);
function read() {}
var read;
console.log(typeof read, read.length);
