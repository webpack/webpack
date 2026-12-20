var enabled = false;
console.firstLoopConditional = function () {
	if (enabled) for (var value = 5; 0;);
	console.log("conditional", value);
};
console.firstLoopConditional();
enabled = true;
console.firstLoopConditional();
