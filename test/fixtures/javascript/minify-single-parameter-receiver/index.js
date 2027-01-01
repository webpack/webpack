(function (target) {
	target.read = function () { return this.value; };
	console.log(target.read(), target.value);
})({ value: 4 });
