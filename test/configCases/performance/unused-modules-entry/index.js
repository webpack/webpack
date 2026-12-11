// An entry runs for its effect and nothing imports it, so it is not a module
// bundled for nothing, even when no library reads its exports.
global.__ENTRY_RAN__ = true;

export const unread = 1;

export default function unreadToo() {}

it("should not report an entry module whose exports nothing reads", () => {
	expect(global.__ENTRY_RAN__).toBe(true);
	expect(__STATS__.warnings).toHaveLength(0);
});