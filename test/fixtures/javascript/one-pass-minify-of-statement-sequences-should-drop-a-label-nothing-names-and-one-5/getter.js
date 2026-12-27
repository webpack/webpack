var trace = [],
	holder = {
		get value() {
			trace.push("get");
			return trace.length;
		}
	};
L: for (var i = 0; i < 3; i++)
	switch (holder.value) {
		case 2:
			break L;
		default:
			trace.push("body" + i);
	}
console.log(trace.join(","));
