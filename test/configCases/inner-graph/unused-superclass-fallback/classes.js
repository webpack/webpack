// The fallback must not pick up a local binding with a global's name.
const Object = 42;

class Base {}

export class WithConstructor extends Base {
	constructor() {
		super();
	}
}

export class WithoutConstructor extends Base {}

export const used = "used";

// Keeps this module, and so the unused classes, in the output.
globalThis.unusedSuperclassFallbackLoaded = Object;
