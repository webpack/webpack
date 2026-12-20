[
	{
		3: (function () {
			console.log("called", typeof globalThis);
		})()
	}
];
[
	(function () {
		console.log("first");
	})(),
	(function () {
		console.log("second");
	})()
];
