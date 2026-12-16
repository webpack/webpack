({ valueOf() { console.log("left conversion"); return 1; } }) <
	({ valueOf() { console.log("right conversion"); return 3; } }) >
	(console.log("right operand"), 2);
