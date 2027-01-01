import type { i32 } from "../../../tooling/ironclad/ironclad";
import type { Borrowed } from "../../../tooling/ironclad/markers";

// Owned and plain code in one TypeScript file.

class Mark {
	at: i32;

	constructor(at: i32) {
		this.at = at;
	}
}

function endOf(mark: Borrowed<Mark>): i32 {
	return mark.at + 1;
}

const shape = (at: number) => ({ at, text: [at].join() });

export const run = (): unknown => [endOf(new Mark(4)), shape(5)];
