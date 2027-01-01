import { data, flagged } from "./barrel";

it("should read a required object with an __esModule flag as an object", () => {
	expect(flagged.port).toBe(80);
	expect(flagged.host).toBeUndefined();
	expect("host" in flagged).toBe(false);
	expect("toString" in flagged).toBe(true);
	expect(data.list.length).toBe(2);
});

it("should allow writing to a required object with an __esModule flag", () => {
	flagged.port = 81;
	expect(flagged.port).toBe(81);
	flagged.port = 80;
});
