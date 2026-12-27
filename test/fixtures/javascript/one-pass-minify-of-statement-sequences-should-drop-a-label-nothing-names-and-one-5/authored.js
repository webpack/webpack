try {
	L: for (var i = 0; i < 3; i++)
		switch (i) {
			case 1:
				break L;
			default:
				missing.handler(function () {
					return i;
				});
		}
} catch (error) {
	console.log(error.name, error.message);
}
