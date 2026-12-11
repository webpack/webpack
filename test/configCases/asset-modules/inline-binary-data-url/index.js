import binary from "./sample.txt?inline-41ff42";
import incomplete from "./sample.txt?inline-e282";
import overlong from "./sample.txt?inline-c080";
import surrogate from "./sample.txt?inline-eda080";
import unicode from "./sample.txt?inline-636166c3a920e29895";
import replacement from "./sample.txt?inline-41efbfbd42";
import bom from "./sample.txt?inline-efbbbf41";
import nul from "./sample.txt?inline-410042";
import reserved from "./sample.txt?inline-21252728292a233f2f2c";
import empty from "./sample.txt?inline-";
import ascii from "./sample.txt?inline-414243";
import auto from "./sample.txt?auto-41ff42";
import base64 from "./sample.txt?base64-41ff42";
import custom from "./sample.txt?custom-41ff42";
import text from "./sample.txt?text-636166c3a9";
import png from "../_images/file.png";
import pngBytes from "../_images/file.png?bytes";
import inherited from "data:application/x-inline-test,%41%ff%42";
import converted from "data:application/x-inline-test;base64,Qf9C";
import changed from "data:application/x-inline-changed,A";

/**
 * @param {string} url generated data URL
 * @returns {Buffer} decoded payload bytes
 */
const decode = (url) => {
	const payload = url.slice(url.indexOf(",") + 1);
	return Buffer.from(
		payload.replace(/%([0-9a-f]{2})/gi, (_, hex) =>
			String.fromCharCode(Number.parseInt(hex, 16))
		),
		"latin1"
	);
};

it("preserves bytes in non-base64 data URLs", () => {
	for (const [url, hex] of [
		[binary, "41ff42"],
		[incomplete, "e282"],
		[overlong, "c080"],
		[surrogate, "eda080"],
		[unicode, "636166c3a920e29895"],
		[replacement, "41efbfbd42"],
		[bom, "efbbbf41"],
		[nul, "410042"],
		[reserved, "21252728292a233f2f2c"],
		[empty, ""],
		[ascii, "414243"],
		[auto, "41ff42"],
		[text, "636166c3a9"]
	]) {
		expect(decode(url)).toEqual(Buffer.from(hex, "hex"));
	}
	expect(decode(png)).toEqual(Buffer.from(pngBytes));
	expect(decode(binary)).toEqual(Buffer.from([0x41, 0xff, 0x42]));
});

it("retains the existing encoding for valid UTF-8", () => {
	expect(unicode).toBe("data:text/plain,caf%C3%A9%20%E2%98%95");
	expect(replacement).toBe("data:text/plain,A%EF%BF%BDB");
	expect(bom).toBe("data:text/plain,%EF%BB%BFA");
	expect(nul).toBe("data:text/plain,A%00B");
	expect(reserved).toBe("data:text/plain,%21%25%27%28%29%2a%23%3F%2F%2C");
	expect(empty).toBe("data:text/plain,");
	expect(ascii).toBe("data:text/plain,ABC");
	expect(text).toBe("data:text/plain,caf%C3%A9");
});

it("keeps base64 and custom data URL encoders unchanged", () => {
	expect(base64).toBe("data:text/plain;base64,Qf9C");
	expect(custom).toBe("data:application/custom;base64,Qf9C");
	for (const url of [base64, custom]) {
		expect(Buffer.from(url.slice(url.indexOf(",") + 1), "base64")).toEqual(
			Buffer.from([0x41, 0xff, 0x42])
		);
	}
});

it("preserves or regenerates input data URLs as appropriate", () => {
	expect(inherited).toBe("data:application/x-inline-test,%41%ff%42");
	expect(decode(inherited)).toEqual(Buffer.from([0x41, 0xff, 0x42]));
	expect(decode(converted)).toEqual(Buffer.from([0x41, 0xff, 0x42]));
	expect(decode(changed)).toEqual(Buffer.from([0x41, 0xff]));
});
