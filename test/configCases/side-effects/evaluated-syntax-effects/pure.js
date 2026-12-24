import { call } from "./state";
import * as state from "./state";

const key = "key";
const {
	port = 8080,
	[key]: value = () => call("pure"),
	marked = /*#__PURE__*/ call("pure"),
	...others
} = { host: "localhost" };
const [first = key, , ...rest] = [1, call];
const [letter] = "letters";
const isIn = 0 in ["zero"];

switch (key) {
	case "key":
	case /*#__PURE__*/ call("pure"):
	default:
}

const largest = Math.max;
const { floor, min: smallest = largest } = Math;
const namespaceCall = state.call;
const { config } = state;
const copied = [...[1], call];
const merged = { ...{ one: 1 } };
const settings = { host: "localhost" };
export const { host } = settings;
export const values = ["value"],
	[value1] = values;

const described = `${settings} ${key}`;
const dashed = `${{ "data-host": 1 }}`;
const count = 1;
const converted = `${count} ${described} ${[key, [count]]} ${undefined} ${() => call}`;
const chosen = `${typeof call} ${call ? key : count} ${Math.PI} ${!call} ${null}`;
const joined = `${key || count} ${[, key]}`;
const assetUrl = `${__webpack_public_path__}image.png?${__webpack_hash__}`;
const aliased = settings;
const picked = `${(0, settings)} ${aliased} ${aliased} ${false && call} ${call && key} ${key || call} ${false ? call : 1} ${true ? 1 : call}`;
const negated = `${-count} ${-count}`;
const tagged = /*#__PURE__*/ call`${call}`;
const { ["max"]: maximum } = Math;
const Base = class {};

class Child extends Base {
	later = readLater;

	static own = Child;

	method() {
		return readLater;
	}
}

const readsLater = () => readLater;
let readLater = 1;
const Named = class Named {
	static own = Named;
};

export default class {}
