// `http`: requests and responses between the client and the server of one process.
const http = require("http");
const net = require("net");

const listen = (server) =>
	new Promise((resolve) => {
		server.listen(0, "127.0.0.1", () => resolve(server.address().port));
	});

const close = (server) =>
	new Promise((resolve) => {
		server.close(resolve);
		server.closeAllConnections();
	});

const undated = (headers) => {
	const { date, host, ...rest } = headers;
	return [typeof date, rest];
};

/**
 * @param {object} options the options of a request
 * @param {string[]=} parts what its body is written in
 * @returns {Promise<unknown[]>} its response, or its error
 */
const ask = (options, parts = []) =>
	new Promise((resolve) => {
		const request = http.request(
			{ host: "127.0.0.1", ...options },
			(response) => {
				let body = "";
				response.setEncoding("utf8");
				response.on("data", (chunk) => {
					body += chunk;
				});
				response.on("end", () =>
					resolve([
						response.statusCode,
						response.statusMessage,
						undated(response.headers),
						body,
						response.trailers,
						response.complete
					])
				);
				response.on("error", (error) => resolve(`response ${error.code}`));
			}
		);
		request.on("error", (error) =>
			resolve(`${error.message.replace(/:\d+/, "")} ${error.code}`)
		);
		for (const part of parts) request.write(part);
		request.end();
	});

/**
 * @param {number} port a server
 * @param {string} text what is sent to it
 * @returns {Promise<string>} all it answers
 */
const send = (port, text) =>
	new Promise((resolve) => {
		let answer = "";
		const socket = net.connect(port, "127.0.0.1", () => socket.write(text));
		socket.setEncoding("latin1");
		socket.on("data", (chunk) => {
			answer += chunk;
		});
		socket.on("close", () => resolve(answer.replace(/Date: [^\r]*\r\n/g, "")));
		socket.on("error", () => {});
	});

exports.answers = async () => {
	const seen = [];
	const server = http.createServer(async (request, response) => {
		let body = "";
		for await (const chunk of request) body += chunk;
		seen.push([request.method, request.url, undated(request.headers), body]);
		if (request.url === "/chunks") {
			response.setHeader("Trailer", "X-End");
			response.write("é");
			response.write("two");
			response.addTrailers({ "X-End": "yes" });
			response.end();
		} else if (request.url === "/none") {
			response.writeHead(204, "Nothing Here", { "X-A": ["1", "2"] });
			response.end("ignored");
		} else {
			response.statusCode = 201;
			response.setHeader("Set-Cookie", ["a=1", "b=2"]);
			response.setHeader("X-Upper", "V");
			response.end(`you sent ${body}`);
		}
	});
	const port = await listen(server);
	const answers = [
		await ask({ port, path: "/a?b=c", headers: { "X-Own": "1", Cookie: "z" } }),
		await ask({ port, path: "/chunks", method: "POST" }, ["one", "two"]),
		await ask({ port, path: "/none", method: "put" }, ["x"]),
		await ask({ port, path: "/", method: "HEAD" }),
		await ask(
			{
				port,
				path: "/",
				method: "POST",
				headers: { "Content-Length": 2 },
				auth: "user:password"
			},
			["ab"]
		)
	];
	await close(server);
	return [answers, seen];
};

exports.writesWhatItReads = async () => {
	const server = http.createServer((request, response) => {
		if (request.url === "/2") {
			setImmediate(() => response.end("second"));
		} else {
			setTimeout(() => response.end("first"), 10);
		}
	});
	const port = await listen(server);
	const answers = [
		await send(
			port,
			"GET /1 HTTP/1.1\r\nHost: a\r\n\r\nGET /2 HTTP/1.1\r\nHost: a\r\nConnection: close\r\n\r\n"
		),
		await send(port, "GET / HTTP/1.0\r\n\r\n"),
		await send(port, "GET / HTTP/1.1\r\n\r\n"),
		await send(port, "nonsense\r\n\r\n"),
		await send(
			port,
			"POST /2 HTTP/1.1\r\nHost: a\r\nExpect: 100-continue\r\nConnection: close\r\nTransfer-Encoding: chunked\r\n\r\n3;x=y\r\nabc\r\n0\r\n\r\n"
		),
		await send(port, `GET / HTTP/1.1\r\nA: ${"x".repeat(20000)}\r\n\r\n`)
	];
	await close(server);
	return answers;
};

exports.fails = async () => {
	const server = http.createServer((request, response) => {
		if (request.url === "/cut") {
			response.writeHead(200, { "Content-Length": 100 });
			response.write("short");
			setTimeout(() => response.destroy(), 5);
		} else if (request.url === "/hang") {
			request.socket.destroy();
		}
	});
	const port = await listen(server);
	const log = [
		await ask({ port, path: "/cut" }),
		await ask({ port, path: "/hang" })
	];
	const slow = http.get({
		port,
		host: "127.0.0.1",
		path: "/slow",
		timeout: 20
	});
	await new Promise((resolve) => {
		slow.on("timeout", () => {
			log.push("timeout");
			slow.destroy();
		});
		slow.on("error", (error) => log.push(error.message));
		slow.on("close", resolve);
	});
	await close(server);
	log.push(await ask({ port }));
	for (const run of [
		() => http.request({ path: "/a b" }),
		() => http.request("https://a.b"),
		() => http.request({ method: "A B" }),
		() => http.request({ port: 1, headers: { "a b": "c" } }),
		() => http.request({ port: 1, headers: { a: "\n" } }),
		() => http.request({ agent: {} })
	]) {
		try {
			run();
		} catch (error) {
			log.push(`${error.name} ${error.code} ${error.message}`);
		}
	}
	return log;
};

exports.keepsConnections = async () => {
	const ports = new Set();
	const server = http.createServer((request, response) => {
		ports.add(request.socket.remotePort);
		response.end(request.headers.connection);
	});
	const port = await listen(server);
	const agent = new http.Agent({ keepAlive: true, maxSockets: 1 });
	const answers = await Promise.all([
		ask({ port, agent }),
		ask({ port, agent }),
		ask({ port, agent })
	]);
	const single = ports.size;
	const free = Object.keys(agent.freeSockets).length;
	const closing = await ask({ port, agent: false });
	agent.destroy();
	await close(server);
	return [answers.map((answer) => answer[3]), single, free, closing[3]];
};

exports.changesProtocol = async () => {
	const server = http.createServer();
	server.on("upgrade", (request, socket, head) => {
		socket.write(
			`HTTP/1.1 101 Switching Protocols\r\nUpgrade: echo\r\nConnection: Upgrade\r\n\r\n${head}`
		);
		socket.on("data", (chunk) => socket.end(String(chunk).toUpperCase()));
	});
	const port = await listen(server);
	const result = await new Promise((resolve, reject) => {
		const request = http.get({
			port,
			host: "127.0.0.1",
			headers: { Connection: "Upgrade", Upgrade: "echo" }
		});
		request.on("error", reject);
		request.on("upgrade", (response, socket) => {
			let text = "";
			socket.on("data", (chunk) => {
				text += chunk;
			});
			socket.on("close", () =>
				resolve([response.statusCode, response.headers, text])
			);
			socket.write("hello");
		});
	});
	await close(server);
	return result;
};

exports.sendsMuch = async () => {
	const server = http.createServer((request, response) => {
		request.pipe(response);
	});
	const port = await listen(server);
	const [, , , body] = await ask(
		{ port, method: "POST" },
		Array.from({ length: 40 }, () => "abcdefgh".repeat(8000))
	);
	await close(server);
	return [body.length, new Set(body.match(/.{8}/g)).size];
};
