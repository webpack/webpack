const tick = () => new Promise(resolve => setTimeout(resolve, 0));

it("should settle a script external when the head is a form with a removeChild input", async () => {
	// `<form name="head"><input name="removeChild"></form>` in the page
	const form = document.createElement("form");
	form.removeChild = document.createElement("input");
	const head = document.head;
	document.head = form;

	try {
		const promise = import("myExternal");
		await tick();

		const script = form._children.find(child => child.nodeName === "SCRIPT");
		expect(script).toBeDefined();

		window.myGlobal = { loaded: true };
		try {
			script.onload({ type: "load", target: script });
		} catch (_err) {
			// the shadowed `removeChild` is no function
		}

		const result = await Promise.race([promise, tick().then(() => "pending")]);
		expect(result).not.toBe("pending");
		expect(result.loaded).toBe(true);
	} finally {
		document.head = head;
	}
});
