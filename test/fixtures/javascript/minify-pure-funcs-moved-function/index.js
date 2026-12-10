var log = [];
function debug(message) {
	log.push(message);
}
debug(
	(function () {
		log.push("argument ran");
		return "dropped";
	})()
);
console.log(log.join());
