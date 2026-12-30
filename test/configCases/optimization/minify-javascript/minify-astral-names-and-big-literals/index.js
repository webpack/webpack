class Base {}
class 𠮷 extends Base {}

it("should keep the space beside a name outside the basic plane", () => {
	const 𠮶 = new 𠮷();
	expect(𠮶 instanceof Base).toBe(true);
	expect(𠮷.name).toBe("𠮷");
	expect("length" in 𠮷 && 𠮷 instanceof Function).toBe(true);
});

it("should round a literal past the safe integers once", () => {
	expect(0x1000000000000081).toBe(Number("0x1000000000000081"));
	expect(0o1000000000000000006).toBe(Number("0o1000000000000000006"));
	expect(0x1000000000000081 - 0x1000000000000000).toBe(256);
});
