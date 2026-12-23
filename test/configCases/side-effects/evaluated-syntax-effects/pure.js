import { call } from "./state";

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
