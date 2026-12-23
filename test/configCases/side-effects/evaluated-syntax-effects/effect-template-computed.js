import { call } from "./state";

const key = "toString";
const object = {
	[key]() {
		return call("computed template");
	}
};
const text = `${object}`;
