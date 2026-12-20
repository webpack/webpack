var log = [];
function target(event) {
	return function () {
		var name = (log.push("read"), event.target),
			kind = event.kind;
		log.push(kind);
		return (name && name !== "_self") || kind === "modified";
	}();
}
function readers(items) {
	var made = [];
	for (var i = 0; i < items.length; i++) {
		made.push(
			function () {
				var item = items[i];
				return function () {
					return item.value;
				};
			}()
		);
	}
	return made.map(function (read) {
		return read();
	});
}
console.log(
	target({ target: "_blank", kind: "plain" }),
	target({ target: "_self", kind: "modified" }),
	readers([{ value: 1 }, { value: 2 }]).join(),
	log.join()
);
