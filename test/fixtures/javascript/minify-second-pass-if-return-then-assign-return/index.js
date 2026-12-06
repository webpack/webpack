var state, hasRequiredState;
export function requireState() {
	if (hasRequiredState) return state;
	hasRequiredState = 1;
	state = { mark: 16 };
	return state;
}
