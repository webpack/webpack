import bytes from "data:application/octet-stream;base64,AAEC/f7/" with { type: "bytes" };

export default Array.from(bytes);
export const usesNativeDecoder = __webpack_require__.tb
	.toString()
	.includes("Uint8Array.fromBase64");
