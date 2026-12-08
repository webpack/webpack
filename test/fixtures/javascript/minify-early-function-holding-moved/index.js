var log = [];
// Read before its declaration, a function moves there with the function
// it reads once, declared after that read too.
(function (exports) {
	exports.toBytes = toBytes;
	var Bytes = Array;
	function lengthOf(text, valid, padding) {
		log.push("length " + text);
		return ((valid + padding) * 3) / 4 - padding;
	}
	function toBytes(text) {
		return new Bytes(lengthOf(text, 4, 0));
	}
	log.push(exports.toBytes("abcd").length);
})({});
console.log(log.join());
