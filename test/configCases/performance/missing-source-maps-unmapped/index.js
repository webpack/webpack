import lost from "./lost";
import image from "./image.svg";
import text from "./text.txt";
import data from "./data.json";
import page from "./page.html";

it("should report only a module whose content reaches a source map", () => {
	expect(lost).toBe(1);
	expect(image).toMatch(/\.svg$/);
	expect(text.trim()).toBe("1");
	expect(data.value).toBe(1);
	expect(page).toContain("<p>1</p>");
});
