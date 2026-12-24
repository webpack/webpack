export function update(state, input) {
	var words = state.words;
	// Working values
	var first = words[0];
	var second = words[1];
	// Iteration
	for (var index = 0; index < input.length; index++) {
		first = input[index] + first;
		second = second + first;
	}
	words[0] = first;
	words[1] = second;
	return words;
}
