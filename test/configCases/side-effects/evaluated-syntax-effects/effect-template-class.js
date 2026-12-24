import { call } from "./state";

class Named {
	static toString() {
		return call("class template");
	}
}
const text = `${Named}`;
