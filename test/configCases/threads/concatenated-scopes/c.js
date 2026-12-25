// A slash after a brace DefinePlugin puts in may divide or start a regular
// expression, which only a parse tells, so this module's scopes are still
// parsed on a thread
export default function matches(value) {
	return MATCHER.test(value);
}
