import { call, config, list } from "./state";

const key = "key";
const {
	port = 8080,
	[key]: value = () => call("pure"),
	nested: { inner = /*#__PURE__*/ call("pure") } = {},
	...others
} = config;
const [first = key, , ...rest] = list;
