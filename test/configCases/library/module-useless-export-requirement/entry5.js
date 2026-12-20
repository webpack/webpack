import concat from "./concat";

export const value = 1;

const target = {};
__webpack_require__.d(target, { x: () => value });

it("should keep the helpers the entry calls itself", () => {
	expect(concat).toEqual({});
	expect(target.x).toBe(1);
});
