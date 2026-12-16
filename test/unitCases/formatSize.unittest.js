"use strict";

const formatSize = require("../../lib/util/formatSize");

describe("SizeFormatHelpers", () => {
	describe("formatSize", () => {
		it("should handle zero size", () => {
			expect(formatSize(0)).toBe("0 bytes");
		});

		it("should handle negative size", () => {
			expect(formatSize(-1)).toBe("0 bytes");
		});

		it("should handle fractional bytes", () => {
			expect(formatSize(0.5)).toBe("0.5 bytes");
		});

		it("should handle bytes", () => {
			expect(formatSize(1000)).toBe("1000 bytes");
		});

		it("should handle integer kibibytes", () => {
			expect(formatSize(2048)).toBe("2 KiB");
		});

		it("should handle float kibibytes", () => {
			expect(formatSize(2560)).toBe("2.5 KiB");
		});

		it("should handle integer mebibytes", () => {
			expect(formatSize(10 * 1024 * 1024)).toBe("10 MiB");
		});

		it("should handle float mebibytes", () => {
			expect(formatSize(12.5 * 1024 * 1024)).toBe("12.5 MiB");
		});

		it("should handle integer gibibytes", () => {
			expect(formatSize(3 * 1024 * 1024 * 1024)).toBe("3 GiB");
		});

		it("should handle float gibibytes", () => {
			expect(formatSize(1.2 * 1024 * 1024 * 1024)).toBe("1.2 GiB");
		});

		it("should handle tebibytes", () => {
			expect(formatSize(2 * 1024 ** 4)).toBe("2 TiB");
		});

		it("should handle pebibytes", () => {
			expect(formatSize(3 * 1024 ** 5)).toBe("3 PiB");
		});

		it("should clamp sizes beyond the largest unit", () => {
			expect(formatSize(5 * 1024 ** 6)).toBe("5120 PiB");
		});

		it("should keep every digit of sizes between 1000 and 1023", () => {
			expect(formatSize(1023)).toBe("1023 bytes");
			expect(formatSize(1001 * 1024)).toBe("1001 KiB");
		});

		it("should move to the next unit when rounding reaches it", () => {
			expect(formatSize(1023.9)).toBe("1 KiB");
			expect(formatSize(1048575)).toBe("1 MiB");
			expect(formatSize(1073741823)).toBe("1 GiB");
		});

		it("should handle undefined/NaN", () => {
			expect(formatSize()).toBe("unknown size");
			expect(formatSize(Number.NaN)).toBe("unknown size");
		});
	});
});
