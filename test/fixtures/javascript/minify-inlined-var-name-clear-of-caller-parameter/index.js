globalThis.rect = "rect";
globalThis.run = function (callback) {
	return callback(null, {
		show: function (x) {
			console.log("shown", x);
		}
	});
};

function open(menu) {
	var rect = globalThis.rect;
	menu.show(rect);
}

globalThis.run(function (unused, menu) {
	open(menu);
});
