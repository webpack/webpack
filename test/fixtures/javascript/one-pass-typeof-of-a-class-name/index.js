var effects = [];
function plain() {
	class Empty {}
	return typeof Empty;
}
function effectful() {
	class Logged {
		static tag = effects.push("static");
	}
	return typeof Logged;
}
function constructed() {
	class Made {}
	return [typeof Made, new Made() instanceof Made];
}
function reassigned() {
	class Moved {}
	Moved = 1;
	return typeof Moved;
}
function inner() {
	class Self {
		static kind = typeof Self;
	}
	return [typeof Self, Self.kind];
}
function early() {
	try {
		return typeof Later;
	} catch (error) {
		return error.name;
	} finally {
		// eslint-disable-next-line no-unused-vars
		class Later {}
	}
}
console.log(plain(), effectful(), constructed(), reassigned(), inner(), early(), effects);
