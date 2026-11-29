var A = class {},
	B = class {};
(function (q) {
	var r = class extends (q ? A : B) {};
	console.log(typeof r, new r() instanceof A);
})(Math.random() < 2);
