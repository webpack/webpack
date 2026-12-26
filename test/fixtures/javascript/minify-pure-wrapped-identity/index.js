// A function a pure call hands back is called where it stands, but where what
// it hands back is no plain function, takes a rest or is passed something else.
function same(value) {
	return value;
}
function sameOfRest(...values) {
	return values[0];
}
function makes(value) {
	return () => say("made", value);
}
async function makesLater(value) {}
function drops(value) {}
const attempt = (run) => {
	try {
		run();
	} catch (error) {
		say(error.name);
	}
};
attempt(() => (/* @__PURE__ */ sameOfRest(given))());
attempt(() => (/* @__PURE__ */ same(makes(say)))());
attempt(() => (/* @__PURE__ */ same(say))());
attempt(() => (/* @__PURE__ */ same(makesLater(say)))());
attempt(() => (/* @__PURE__ */ same(say(given, 2)))());
attempt(() => (/* @__PURE__ */ same(/* @__PURE__ */ same(function () {})())(say))());
attempt(() => (/* @__PURE__ */ same(function () {}))());
attempt(() => say((drops(say))(say)));
(/* @__PURE__ */ same(function () {}))();
