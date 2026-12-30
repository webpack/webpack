const trace = [], holder = {
	get value() { trace.push("get"); return 2; },
	set value(next) { trace.push(next); }
};
trace.push("before"), holder.value += 1;
console.log(trace.join());
