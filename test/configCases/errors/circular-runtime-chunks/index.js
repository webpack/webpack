it("should compile", () => {});

// never called: only the chunk graph matters
export function start() {
	return new Worker(new URL("./a.js", import.meta.url));
}
