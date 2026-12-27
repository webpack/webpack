var log = [];
var outer = 1;
function shadow() {
	label: for (var i = 5; 0; 0) var outer = 2;
	outer++;
	return outer;
}
function masked() {
	label: for (var j = 5; 0; 0) var masked = 2;
	masked &= 0;
	return masked;
}
function nested() {
	first: second: for (var k = 5; 0; 0) var nested = 2;
	nested |= 1;
	return nested;
}
function started() {
	label: for (var start = next(); 0; 0) var later = 2;
	return [start, later];
}
function next() {
	return 7;
}
log.push(shadow(), outer, masked(), nested(), started().join("/"));
console.log(log.join(","));
