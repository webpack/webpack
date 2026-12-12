import empty from "data:application/octet-stream;base64," with { type: "bytes" };
import one from "data:application/octet-stream;base64,/w==" with { type: "bytes" };
import two from "data:application/octet-stream;base64,/v8=" with { type: "bytes" };
import three from "data:application/octet-stream;base64,AP7/" with { type: "bytes" };
import six from "data:application/octet-stream;base64,AAEC/f7/" with { type: "bytes" };
import buildTime from "./loader.js!./build-time.js";

it("should use a host-compatible decoder during loader execution", () => {
	expect(buildTime.default).toEqual([0, 1, 2, 253, 254, 255]);
	expect(buildTime.usesNativeDecoder).toBe(false);
});

it("should decode empty, padded and unpadded assets", () => {
	if (EXPECT_NO_BUFFER) expect(typeof Buffer).toBe("undefined");
	expect(Array.from(empty)).toEqual([]);
	expect(Array.from(one)).toEqual([255]);
	expect(Array.from(two)).toEqual([254, 255]);
	expect(Array.from(three)).toEqual([0, 254, 255]);
	expect(Array.from(six)).toEqual([0, 1, 2, 253, 254, 255]);
	expect(nativeDecodeCalls()).toBe(EXPECT_NATIVE ? 5 : 0);
});

it("should preserve the byte array and buffer contract", () => {
	for (const bytes of [empty, one, two, three, six]) {
		expect(bytes).toBeInstanceOf(Uint8Array);
		expect(bytes.byteOffset).toBe(0);
		expect(bytes.buffer.byteLength).toBe(bytes.byteLength);
		expect(bytes.buffer.immutable).toBe(true);
		expect(Object.isFrozen(bytes.buffer)).toBe(true);
		for (const method of ["resize", "transfer", "transferToFixedLength"]) {
			expect(() => bytes.buffer[method](0)).toThrow("ArrayBuffer is immutable");
		}
	}
});

it("should emit the selected decoder", () => {
	expect(__webpack_require__.tb.toString()).toMatchSnapshot();
});
