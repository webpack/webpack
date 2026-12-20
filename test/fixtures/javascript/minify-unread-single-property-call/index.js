function run(fn) {
	[{ 3: (function () {
		function local() {
			console.log("local");
		}
		fn(local);
	})() }];
}

run((callback) => callback());
[{ [console.log("key")]: (function () {
	console.log("value");
})() }];
[{ first: (function () {
	console.log("first");
})(), second: console.log("second") }];
