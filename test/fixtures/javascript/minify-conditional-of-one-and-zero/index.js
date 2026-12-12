var log = [];
function count(a, b, o) {
	log.push(a ? 1 : 0, a ? 0 : 1, a == b ? 1 : 0, o.p(a) ? 1 : 0);
	log.push(a || b ? 1 : 0, a == b ? 0 : 1, (a ? 1 : 0).toFixed(1));
}
var o = {
	p: function (value) {
		return value > 1;
	}
};
count(0, 0, o);
count(2, 1, o);
console.log(log.join());
