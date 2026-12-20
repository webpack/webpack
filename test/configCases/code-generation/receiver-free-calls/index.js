import { calls } from "./helper";

const source = () => require("fs").readFileSync(__filename, "utf8");

it("should call a const arrow export without the receiver wrapper", () => {
	expect(calls()).toEqual([2, 4, 4, undefined, undefined]);
	for (const name of ["arrow", "renamed", "default"]) {
		expect(source()).not.toMatch(
			new RegExp(`\\(0,[^()]*\\b${name}\\b[^()]*\\)\\(`)
		);
	}
});

it("should keep the wrapper where the export may read its receiver", () => {
	for (const name of ["plain", "notArrow"]) {
		expect(source()).toMatch(new RegExp(`\\(0,[^()]*\\b${name}\\b[^()]*\\)\\(`));
	}
});
