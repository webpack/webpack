// A string an `if` keeps prints as a statement `&&` cannot hold.
var log = [];
function hit(value) {
	log.push(value);
	return value;
}
if (hit(1)) {
	"text" || 0;
}
if (hit(0)) "text" || hit(2);
console.log(log.join());
