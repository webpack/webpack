import { cases } from "./matrix?eager";

const expected = { missing: false, own: true, parse: true };

for (const [shape, observer, observe] of cases) {
	it(`should see what "${shape}" has at runtime through "${observer}"`, () => {
		expect(observe()).toEqual(expected);
	});
}

it("should see the same from a lazy chunk", async () => {
	const { cases: lazyCases } = await import("./matrix?lazy");
	expect(lazyCases).toHaveLength(cases.length);
	for (const [shape, observer, observe] of lazyCases) {
		expect({ shape, observer, ...observe() }).toEqual({
			shape,
			observer,
			...expected
		});
	}
});
