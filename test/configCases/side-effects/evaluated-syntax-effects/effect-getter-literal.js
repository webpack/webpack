import { call } from "./state";

const { value } = {
	get value() {
		return call("literal getter");
	}
};
