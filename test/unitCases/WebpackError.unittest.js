"use strict";

const util = require("util");
const WebpackError = require("../../lib/errors/WebpackError");

describe("WebpackError", () => {
	class CustomError extends WebpackError {
		constructor() {
			super();

			this.name = "CustomError";
			this.message = "CustomMessage";
			this.details = "CustomDetails";

			Error.captureStackTrace(this, this.constructor);
		}
	}

	it("should provide inspect method for use by for util.inspect", () => {
		const error = new CustomError();
		expect(error.toString()).toContain("CustomError: CustomMessage");
		expect(error.stack).toContain(__filename);
		expect(util.inspect(error)).toBe(`${error.stack}\nCustomDetails`);
	});
});
