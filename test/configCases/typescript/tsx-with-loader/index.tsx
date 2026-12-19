import { element } from "./component.tsx";

const greeting: string = `hello-${element.children}`;

it("should strip types after a loader transforms JSX in a .tsx file", () => {
	expect(greeting).toBe("hello-from-loader");
	expect(element).toEqual({ tag: "span", children: "from-loader" });
});
