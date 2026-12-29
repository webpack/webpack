const log = []; const wait = (x, fail) => Promise.resolve().then(() => { if (fail) throw new Error(x); return x; });
async function main(a) { log.push("start"); const first = await wait("one"); if (first !== "one") return "never"; try { await wait("two", true); log.push("missed"); } catch (error) { log.push(error.message); } finally { log.push(await wait("finally")); } for (const x of [1, 2]) { if (x === 2 && (await wait(x))) break; log.push(x + (await x)); } return (await wait(arguments.length)) + a; }
const object = { v: 4, async read() { const inner = async () => (await wait(this.v))?.toFixed(1); return (await inner()) ?? "none"; } };
main(10).then((value) => { log.push(value); return object.read(); }).then((value) => { console.log(value, log.join()); return Promise.all([wait("x", true).catch((e) => e.message), (async () => { throw 5; })().catch((e) => e)]); }).then((all) => console.log(all.join()));
log.push("sync");
