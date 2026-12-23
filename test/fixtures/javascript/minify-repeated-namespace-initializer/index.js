var space;
(function (record) {
	record.x = 1;
	console.log(record.x);
})(space || (space = {}));
(space || (space = {})).y = console.log("second");
