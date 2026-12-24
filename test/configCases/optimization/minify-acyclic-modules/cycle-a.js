import { early } from "./cycle-b";

const label = "cyclic label";

export function late() {
	return label;
}

export { early };
