import { late } from "./cycle-a";

let early;
try {
	early = late();
} catch (error) {
	early = error.name;
}

export { early };
