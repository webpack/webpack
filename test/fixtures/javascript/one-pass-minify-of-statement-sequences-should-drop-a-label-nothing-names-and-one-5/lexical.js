var saved = [];
L: for (let i = 0; i < 4; i++)
	switch (i) {
		case 2:
			break L;
		default:
			saved.push(function () {
				return i;
			});
	}
console.log(
	saved
		.map(function (read) {
			return read();
		})
		.join(",")
);
