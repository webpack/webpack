var log = [];
var props = {
	get error() {
		log.push("error");
	},
	get pastDelay() {
		log.push("pastDelay");
		return log.length > 5;
	}
};
var options = {
	loading: function (ref) {
		var error = ref.error,
			pastDelay = ref.pastDelay;
		if (!pastDelay) return null;
		return null;
	}
};
function grouped(read, other) {
	if (!(read(), other())) return 1;
	return 1;
}
console.log(
	options.loading(props),
	grouped(
		function () {
			log.push("read");
		},
		function () {
			log.push("other");
		}
	),
	log.join()
);
