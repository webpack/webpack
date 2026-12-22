console.checkUnreadNative = function (value) {
	var flag = 1;
	flag
		? (function () {
				+value;
				console.log("native-after", typeof value);
			})()
		: (function () {
				console.log("unreachable-native");
			})();
};
console.checkUnreadComments = function (value) {
	var flag = 1;
	flag
		? (function () {
				/*! kept unread branch */
				console.log("comment", value);
			})()
		: (function () {
				console.log("unreachable-comment");
			})();
};
console.checkUnreadEval = function (value) {
	var local = value;
	var flag = 1;
	flag
		? (function () {
				eval("console.log('eval', local)");
			})()
		: (function () {
				console.log("unreachable-eval");
			})();
};
console.checkUnreadDefault = function (value) {
	var flag = 1;
	flag
		? (function (argument = value) {
				console.log("default", argument);
			})()
		: (function () {
				console.log("unreachable-default");
			})();
};
console.checkUnreadReceiver = function (value) {
	var flag = 1;
	flag
		? (function () {
				value.method();
				console.log("receiver-tail", value.label);
			})()
		: (function () {
				console.log("unreachable-receiver");
			})();
};
