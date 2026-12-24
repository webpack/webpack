import page from "./page.html";

it("should name a class composed through two modules by its current id", () => {
	expect(page).toContain(`app-c${WATCH_STEP}-c`);
	expect(page).not.toContain(`app-c${1 - WATCH_STEP}-c`);
});
