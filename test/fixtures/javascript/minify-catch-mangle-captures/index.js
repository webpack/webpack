function capture(value) {
	try {
		throw value;
	} catch (problem) {
		var problem = problem + 1;
		return function (other) {
			return [problem, value, other];
		};
	}
}
function independent(first, second) {
	return first + second;
}
console.log(capture(2)(4), independent(5, 6));
