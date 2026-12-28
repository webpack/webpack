import data from "./data.json";
import destructured from "./data.json?destructured";
import { data as reexported } from "./reexport";

it("should read a key named default", () => {
	expect(data.default.default).toBe("inner");
	expect(reexported.default.default).toBe("inner");
});

it("should destructure a key named default", () => {
	const {
		default: { default: inner }
	} = destructured;
	expect(inner).toBe("inner");
});
