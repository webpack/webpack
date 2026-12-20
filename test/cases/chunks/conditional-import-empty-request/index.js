const flag = Math.random() < 2;

it("should return a promise for an empty request a logical expression keeps", () => {
	let promise;
	try {
		promise = import(flag ? "" && "./a" : "./b");
	} catch (_err) {
		// the empty request is optional here, so it only warns
	}
	expect(typeof promise.then).toBe("function");
	return promise.then(
		() => {
			throw new Error("should not resolve");
		},
		err => {
			expect(err.code).toBe("MODULE_NOT_FOUND");
		}
	);
});

it("should reject a side-effectful empty request instead of returning zero", async () => {
	let calls = 0;
	const bump = () => {
		calls++;
		return false;
	};

	try {
		const promise = import(
			flag ? ((bump() || true) ? "" : "./a") && "./a" : "./b"
		);
		expect(typeof promise.then).toBe("function");
		await promise;
	} catch (err) {
		expect(calls).toBe(1);
		expect(err.code).toBe("MODULE_NOT_FOUND");
		return;
	}
	throw new Error("should not resolve");
});
