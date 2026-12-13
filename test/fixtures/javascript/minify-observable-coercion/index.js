const events = [];

function left() {
	events.push("left");
	return {
		valueOf() {
			events.push("left:valueOf");
			return 1;
		}
	};
}

const right = {
	valueOf() {
		events.push("right:valueOf");
		return 2;
	}
};

function makeKey() {
	events.push("makeKey");
	return {
		[Symbol.toPrimitive]() {
			events.push("key:toPrimitive");
			return "field";
		}
	};
}

left() <= right;
(class {
	static [makeKey()] = 2;
});
console.log(events.join(","));
