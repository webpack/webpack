// What `net`, `dns` and `http` do that a native program's own loop has to: each address, each error, both ends.
const dns = require("dns");
const fs = require("fs");
const http = require("http");
const net = require("net");
const os = require("os");
const path = require("path");

const once = (emitter, event) =>
	new Promise((resolve) => {
		emitter.once(event, (...args) => resolve(args));
	});

const about = (error) => ({
	name: error.name,
	message: error.message.replace(/\d{4,5}/g, "PORT"),
	code: error.code,
	errno: error.errno,
	syscall: error.syscall,
	address: error.address,
	hasPort: error.port > 0
});

exports.unixPath = async () => {
	const directory = fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-socket-"));
	const name = path.join(directory, "socket");
	const server = net.createServer((socket) => socket.pipe(socket));
	server.listen(name);
	await once(server, "listening");
	const isThere = fs.existsSync(name);
	const socket = net.connect(name);
	socket.setEncoding("utf8");
	socket.end("echo");
	const [text] = await once(socket, "data");
	const outcome = [server.address() === name, isThere, text];
	outcome.push(socket.remoteAddress, socket.localPort);
	server.close();
	await once(server, "close");
	outcome.push(fs.existsSync(name));
	const [error] = await once(net.connect(name), "error");
	outcome.push(error.code, error.syscall, error.message.replace(name, "NAME"));
	fs.rmdirSync(directory);
	return outcome;
};

exports.namedHost = async () => {
	const server = net.createServer((socket) => socket.end("bye"));
	server.listen(0, "127.0.0.1");
	await once(server, "listening");
	const { port, address, family } = server.address();
	const socket = net.connect({ port, host: "localhost", family: 4 });
	const lookup = once(socket, "lookup");
	let text = "";
	socket.on("data", (bytes) => {
		text += bytes;
	});
	const found = await lookup;
	await once(socket, "close");
	server.close();
	return [address, family, found, text];
};

exports.everyAddress = async () => {
	const server = net.createServer((socket) => {
		socket.end(`${socket.remoteAddress} ${socket.remoteFamily}`);
	});
	server.listen(0);
	await once(server, "listening");
	const { port, address, family } = server.address();
	const socket = net.connect(port, "127.0.0.1");
	const [bytes] = await once(socket, "data");
	server.close();
	return [address, family, String(bytes)];
};

exports.errors = async () => {
	const outcomes = [];
	const server = net.createServer();
	server.listen(0, "127.0.0.1");
	await once(server, "listening");
	const { port } = server.address();
	const second = net.createServer();
	second.listen(port, "127.0.0.1");
	outcomes.push(about((await once(second, "error"))[0]));
	server.close();
	await once(server, "close");
	outcomes.push(
		about((await once(net.connect(port, "127.0.0.1"), "error"))[0])
	);
	const far = net.createServer();
	far.listen(0, "192.0.2.1");
	outcomes.push(about((await once(far, "error"))[0]));
	const missing = net.createServer();
	missing.listen("/no-such-directory/socket");
	const [error] = await once(missing, "error");
	outcomes.push([error.message, error.code, error.address, error.port]);
	return outcomes;
};

exports.writesAfterClose = async () => {
	const server = net.createServer((socket) => socket.destroy());
	server.listen(0, "127.0.0.1");
	await once(server, "listening");
	const socket = net.connect(server.address().port, "127.0.0.1");
	const errors = [];
	socket.on("error", (error) => errors.push(error.syscall));
	await once(socket, "connect");
	const timer = setInterval(() => socket.write("x".repeat(1000)), 2);
	await once(socket, "close");
	clearInterval(timer);
	server.close();
	return [errors.length < 2, socket.destroyed];
};

exports.paused = async () => {
	const size = 5e6;
	const server = net.createServer((socket) => {
		socket.end(Buffer.alloc(size, 7));
	});
	server.listen(0, "127.0.0.1");
	await once(server, "listening");
	const socket = net.connect(server.address().port, "127.0.0.1");
	let length = 0;
	let sum = 0;
	socket.on("data", (bytes) => {
		length += bytes.length;
		sum += bytes[0] + bytes[bytes.length - 1];
		if (length % 3 === 0) {
			socket.pause();
			setTimeout(() => socket.resume(), 1);
		}
	});
	await once(socket, "end");
	server.close();
	return [length, sum % 14];
};

exports.looksUp = async () => {
	const lookup = (host, options) =>
		new Promise((resolve) => {
			dns.lookup(host, options, (error, found, family) => {
				resolve(
					error
						? [error.message, error.code, error.errno, error.syscall]
						: [found, family]
				);
			});
		});
	return [
		await lookup("localhost", { family: 4 }),
		await lookup("localhost", { family: 4, all: true }),
		await lookup("127.0.0.1", {}),
		(await lookup("no-such-host.invalid", {}))[3]
	];
};

exports.manyAtOnce = async () => {
	const server = http.createServer((request, response) => {
		const parts = [];
		request.on("data", (part) => parts.push(part));
		request.on("end", () => {
			response.end(`${request.url} ${Buffer.concat(parts).length}`);
		});
	});
	server.listen(0, "127.0.0.1");
	await once(server, "listening");
	const { port } = server.address();
	const answers = await Promise.all(
		Array.from(
			{ length: 40 },
			(_, i) =>
				new Promise((resolve, reject) => {
					const request = http.request(
						{ port, host: "127.0.0.1", path: `/${i}`, method: "POST" },
						(response) => {
							let text = "";
							response.on("data", (part) => {
								text += part;
							});
							response.on("end", () => resolve(text));
						}
					);
					request.on("error", reject);
					request.end("z".repeat(i * 1000));
				})
		)
	);
	server.close();
	return answers;
};
