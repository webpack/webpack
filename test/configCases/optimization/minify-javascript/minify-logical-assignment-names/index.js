it("should keep inferred names from logical assignments", () => {
	{
		let preserved;
		preserved ||= function () {};
		expect(preserved.name).toBe("preserved");
	}
	{
		let preserved = true;
		preserved &&= () => {};
		expect(preserved.name).toBe("preserved");
	}

	let preservedClass;
	preservedClass ??= class {};
	expect(preservedClass.name).toBe("preservedClass");
});
