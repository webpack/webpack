import * as ns from "./const-esm";

export function writeObjectRest() {
	({ ...ns.constant } = { x: 1 });
}

export function writeArrayElement() {
	[ns.constant] = [1];
}

export function writeArrayRest() {
	[...ns.constant] = [1];
}

export function writeObjectProperty() {
	({ a: ns.constant } = { a: 1 });
}

export function writeLoopObjectRest() {
	for ({ ...ns.constant } of [{ x: 1 }]) {
		// iterate
	}
}

export function writeMultipleTargets() {
	({ a: ns.constant, b: ns.other } = { a: 1, b: 2 });
}

export function writeWithDefaultAndComputedRead() {
	({ [ns.defaultValue]: ns.constant = ns.defaultValue } = {});
}

export function getConstants() {
	return {
		constant: ns.constant,
		other: ns.other,
		defaultValue: ns.defaultValue
	};
}
