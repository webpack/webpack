function shadow(Number) {
	console.log(Number.MAX_VALUE);
	console.log(Number.MIN_VALUE);
}
function different(value) {
	console.log("different", value);
}
function barrier() {
	console.log("barrier");
}
shadow({ MAX_VALUE: 7, MIN_VALUE: 3 });
console.log(Number.MIN_VALUE);
console.log(Number.MAX_VALUE);
different(Number.MIN_VALUE);
console.log(Number.MAX_VALUE, 0);
console.log(Number.MIN_VALUE, 0);
console.log(Number.MAX_VALUE);
barrier();
console.log(Number.MIN_VALUE);
console.log(Number["MAX_VALUE"]);
console.log(Number["MIN_VALUE"]);
console["log"](Number.MAX_VALUE);
console["log"](Number.MIN_VALUE);
console.log(Number.MAX_VALUE);
console.log(/*! keep bound */ Number.MIN_VALUE);
var sink = {
	take: function (value) {
		console.log("sink", value);
	}
};
sink.take(Number.MAX_VALUE);
sink.take(Number.MIN_VALUE);
(sink.take || different)(Number.MAX_VALUE);
(sink.take || different)(Number.MIN_VALUE);
