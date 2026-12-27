function empty(flag) {
	return flag ? void 5 : void 0;
}
with (
	{
		empty: function () {
			return "shadow";
		}
	}
) {
	console.log(empty(0));
}
console.log(empty(0), empty(1));
