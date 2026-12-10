import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("meta-twitter-player-stream: should resolve the twitter:player:stream meta content as an asset", () => {
	expect(page).not.toContain('content="./video.mp4"');
	expect(page).toMatch(
		/<meta name="twitter:player:stream" content="[0-9a-f]+\.mp4">/
	);
	// A non-asset twitter meta stays untouched.
	expect(page).toContain('<meta name="twitter:card" content="player">');
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
