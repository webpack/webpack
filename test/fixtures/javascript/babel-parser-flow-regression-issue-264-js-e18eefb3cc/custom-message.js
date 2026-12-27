console.throwAt = "convert-left";
console.operands.left.valueOf = function () {
	throw Object.defineProperty(Error("ignored"), "message", {
		get: function () {
			console.log("message-getter");
			return "authored own message";
		}
	});
};
