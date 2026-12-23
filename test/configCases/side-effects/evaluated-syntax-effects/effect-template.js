import { call } from "./state";

const object = {
	toString() {
		return call("template");
	}
};
const text = `${object}`;
