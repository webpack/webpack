"use strict";
function run() {
	console.log(
		(function () {
			return void console.log(this);
		})()
	);
	console.log(
		(function () {
			return void console.log(typeof run);
		})()
	);
}
run.call({ tag: 1 });
