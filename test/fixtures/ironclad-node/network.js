// `net`: sockets and servers of one process.
const net = require("net");

const listen = (server) =>
	new Promise((resolve) => {
		server.listen(0, "127.0.0.1", () => resolve(server.address().port));
	});

const follow = (socket, log, name) => {
	for (const event of [
		"lookup",
		"connect",
		"ready",
		"end",
		"finish",
		"error",
		"close",
		"timeout"
	]) {
		socket.on(event, (value) => {
			log.push(
				`${name} ${event}${
					value instanceof Error
						? ` ${value.code} ${value.syscall}`
						: typeof value === "boolean"
							? ` ${value}`
							: ""
				}`
			);
		});
	}
	return socket;
};

const closed = (emitter) =>
	new Promise((resolve) => {
		emitter.on("close", () => setImmediate(resolve));
	});

exports.talks = async () => {
	const client = [];
	const other = [];
	const server = net.createServer((socket) => {
		follow(socket, other, "server");
		socket.setEncoding("utf8");
		socket.on("data", (text) => {
			other.push(text);
			socket.write(`you said ${text}`);
		});
	});
	const port = await listen(server);
	const socket = follow(net.connect(port, "127.0.0.1"), client, "client");
	client.push(socket.connecting, socket.readyState, socket.pending);
	socket.write("hé");
	socket.once("data", (bytes) => {
		client.push(String(bytes), socket.remotePort === port, socket.readyState);
		client.push(socket.bytesRead, socket.bytesWritten, socket.remoteAddress);
		socket.end();
	});
	await closed(socket);
	const isDone = closed(server);
	server.close();
	await isDone;
	return [client, other, server.listening, server.address()];
};

exports.sendsMuch = async () => {
	const size = 3e6;
	const server = net.createServer((socket) => {
		socket.end(Buffer.alloc(size, "ab"));
	});
	const port = await listen(server);
	let length = 0;
	for await (const chunk of net.connect(port, "127.0.0.1")) {
		length += chunk.length;
	}
	server.close();
	return length === size;
};

exports.failsToConnect = async () => {
	const log = [];
	const server = net.createServer();
	const port = await listen(server);
	server.close();
	await closed(server);
	const socket = follow(net.connect(port, "127.0.0.1"), log, "client");
	await closed(socket);
	const busy = net.createServer();
	const taken = await listen(busy);
	const second = net.createServer();
	second.on("error", (error) => log.push([error.code, error.syscall]));
	second.listen(taken, "127.0.0.1");
	await new Promise((resolve) => {
		second.on("error", resolve);
	});
	busy.close();
	await closed(busy);
	for (const run of [
		() => net.connect(70000),
		() => net.connect({}),
		() =>
			net
				.connect("x", 5)
				.on("error", () => {})
				.destroy() && "path",
		() => new net.Socket().setTimeout("a"),
		() => net.createServer(5) && "server",
		() => typeof net.createServer({}, 5)
	]) {
		try {
			log.push(run());
		} catch (error) {
			log.push(`${error.name} ${error.code} ${error.message}`);
		}
	}
	return log;
};

exports.timesOut = async () => {
	const log = [];
	const server = net.createServer((socket) => {
		socket.on("error", () => {});
		socket.resume();
	});
	const port = await listen(server);
	const socket = follow(
		net.connect({ port, host: "127.0.0.1" }),
		log,
		"client"
	);
	socket.setTimeout(20, () => socket.destroy(new Error("late")));
	await closed(socket);
	server.close();
	await closed(server);
	return log;
};

exports.knowsAddresses = () =>
	[
		"127.0.0.1",
		"1.2.3",
		"::1",
		"fe80::1%eth0",
		"::ffff:1.2.3.4",
		"1::2::3",
		"256.1.1.1",
		""
	].map(net.isIP);
