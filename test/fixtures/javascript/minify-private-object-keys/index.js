(function () {
	// Read before it is set, so the values cannot be folded into the reads.
	function late() {
		return [codes.UNKNOWN_ESCAPE, codes.EXPECTED_TOKEN, codes.UNKNOWN_ESCAPE];
	}
	log("late", attempt(late));
	const codes = { EXPECTED_TOKEN: value(1), UNKNOWN_ESCAPE: value(2), a: 3 };
	log("late", attempt(late));

	const counters = { started: value(0), finished: (value(5)) };
	counters.started++;
	[counters.finished] = [counters.started + counters?.finished];
	log("written", counters.started, counters.finished);

	// Each of these could tell the keys apart, so they stay.
	const called = { run: value(receiver), name: value("called") };
	log("called", called.run(), (called.run)(), called.name);
	const tagged = { run: value(receiver), name: value("tagged") };
	log("tagged", tagged.run`text`, tagged.name);
	const deleted = { first: value(1), second: value(2) };
	log("deleted", delete deleted.first, delete deleted?.second, deleted.first);
	const missing = { first: value(1), second: value(2) };
	log("missing", missing.first, typeof missing.toString, missing.a);
	const computed = { first: value(1), second: value(2) };
	log("computed", computed[value("second")], computed.first);
	const escaping = { first: value(1), second: value(2) };
	log("escaping", escaping.first, Object.keys(value(escaping)));
	const named = { first: () => 1, second: value(2) };
	log("named", value(named.first).name, named.second);
	const quoted = { "first-key": value(1), second: value(2) };
	log("quoted", quoted.second);
	const inherited = { __proto__: value({ second: 2 }), first: value(1) };
	log("inherited", inherited.first);
	const spread = { ...value({ second: 2 }), first: value(1) };
	log("spread", spread.first);
	for (var looped = { first: value(1), second: value(2) } in { key: 1 })
		log("looped", looped.first, looped.second);
	const single = { x: value(1), y: value(2) };
	log("single", single.x, single.y);
})();
(function () {
	const seen = { first: value(1), second: value(2) };
	log("pinned", seen.first, eval("seen.second"));
})();
(function () {
	// What nothing calls reads no key: the object still escapes twice.
	const escaped = { longer: value(1) };
	function unused() {
		return [escaped.longer, escaped.longer];
	}
	log("escaped", Object.keys(value(escaped)), Object.keys(value(escaped)));
})();
