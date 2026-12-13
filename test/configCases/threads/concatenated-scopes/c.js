// A regexp put in by DefinePlugin is text the build log does not map, so this
// module's scopes are still parsed on a thread
export default function matches(value) {
	return MATCHER.test(value);
}
