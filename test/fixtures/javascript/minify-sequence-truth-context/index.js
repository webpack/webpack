function sequenceTruth(prefix, value, yes) {
	if ((prefix(), !!value)) {
		try { yes(); } catch (error) { throw error; }
	}
}
function sequenceValue(prefix, value) {
	return prefix(), !!value;
}
function earlierValue(prefix, value) {
	return !!value, prefix();
}
