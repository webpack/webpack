import { servedFrom } from "./served";

// A name a scope declares is that binding, never the slot.
let __webpack_public_path__ = "";

[__webpack_public_path__] = ["https://local.example.com/"];

it("should let a pattern write a declared name of its own", () => {
	expect(__webpack_public_path__).toBe("https://local.example.com/");
});

it("should leave the slot the configuration set", () => {
	expect(servedFrom).toBe("https://configured.example.com/");
});
