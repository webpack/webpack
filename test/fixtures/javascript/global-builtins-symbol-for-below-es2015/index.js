var log = [];
function read(record) {
	var key = record();
	return Symbol.for(key);
}
read(function () {
	log.push("record");
	return "key";
});
console.log(log.join());
