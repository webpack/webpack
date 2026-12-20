interface Shape<T> {}

export default class implements Shape<number> {}
const Other = class implements Shape<number> {};

function identity<T>(value: number): number {
	return value;
}

function empty<>(value: number): number {
	return value;
}

class Repeated<const in out T> {}

function run(async?: number) {
	return identity(async as number);
}

it("keeps comparisons and calls after stripping types", () => {
	const value = 1;
	expect(value as number < 2).toBe(true);
	expect(value as number << 1).toBe(2);
	expect(identity<<T>() => T>(3)).toBe(3);
	expect(run(4)).toBe(4);
	expect(empty<>(5)).toBe(5);
	expect(new Other()).toBeInstanceOf(Other);
	expect(new Repeated()).toBeInstanceOf(Repeated);
});
