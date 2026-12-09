!(function () {
	var key = 42;
	(class {
		[key]() {}
		[key + 40]() {}
	});
})();
!(function () {
	var key = {
		toString() {
			console.log("converted");
			return "k";
		}
	};
	(class {
		[key]() {}
	});
})();
console.log("done");
