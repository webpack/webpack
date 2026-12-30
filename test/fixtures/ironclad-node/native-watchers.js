// `fs.watch`, where a native program asks the system itself.
const fs = require("fs");
const os = require("os");
const path = require("path");

const settle = (delay = 40) =>
	new Promise((resolve) => {
		setTimeout(resolve, delay);
	});

const follow = (name, options) => {
	const seen = new Set();
	const watcher = fs.watch(name, options, (kind, file) => {
		seen.add(`${kind} ${file}`);
	});
	return { seen, watcher };
};

exports.directory = async () => {
	const root = fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-watch-"));
	const { seen, watcher } = follow(root);
	fs.writeFileSync(path.join(root, "é.txt"), "1");
	await settle();
	fs.appendFileSync(path.join(root, "é.txt"), "2");
	fs.renameSync(path.join(root, "é.txt"), path.join(root, "b"));
	fs.unlinkSync(path.join(root, "b"));
	await settle();
	const closed = new Promise((resolve) => {
		watcher.on("close", () => resolve("closed"));
	});
	watcher.close();
	fs.writeFileSync(path.join(root, "late"), "1");
	const outcome = [await closed, [...seen].sort()];
	fs.rmSync(root, { recursive: true });
	return outcome;
};

exports.file = async () => {
	const name = path.join(os.tmpdir(), `ironclad-watched-${process.pid}`);
	fs.writeFileSync(name, "1");
	const { seen, watcher } = follow(name);
	fs.appendFileSync(name, "2");
	await settle();
	watcher.close();
	fs.unlinkSync(name);
	return [...seen].map((item) => item.replace(String(process.pid), "ID"));
};

exports.fails = () => {
	try {
		fs.watch("/no-such-file");
	} catch (error) {
		return [error.message, error.code, error.syscall, error.path];
	}
};
