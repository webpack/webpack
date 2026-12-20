(function () {
	var exported = {};
	exported.read = () => read;
	console.log(typeof exported.read());
	const labels = { title: "Revenue", recordLabel: "review" };
	function read() {
		return [labels.title, labels.recordLabel, labels.recordLabel];
	}
	console.log(read());
})();
