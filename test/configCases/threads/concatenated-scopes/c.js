// A text a plugin puts in that is no expression on its own is read by a
// parse of the module, which goes to a thread
export default function matches(value) {
	return MATCHER.test(value);
}
