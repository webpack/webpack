import axios from "axios/dist/browser/axios.cjs";

it("axios transforms JSON and preserves interceptor order", async () => {
	const log = [];
	const client = axios.create({
		baseURL: "https://example.test/api",
		adapter: async (config) => {
			log.push("adapter");
			expect(config.data).toBe('{"amount":7}');
			expect(config.headers.get("X-Trace")).toBe("invoice");
			return {
				data: '{"total":14}',
				status: 200,
				statusText: "OK",
				headers: {},
				config
			};
		}
	});
	client.interceptors.request.use((config) => {
		log.push("first");
		return config;
	});
	client.interceptors.request.use((config) => {
		log.push("second");
		config.headers.set("X-Trace", "invoice");
		return config;
	});
	client.interceptors.response.use((response) => {
		log.push("response");
		response.data.total += 1;
		return response;
	});
	const response = await client.post("/invoices", { amount: 7 });
	expect(response.data).toEqual({ total: 15 });
	expect(log).toEqual(["second", "first", "adapter", "response"]);
	expect(
		client.getUri({ url: "/invoices", params: { page: 2, query: "a b" } })
	).toBe("https://example.test/api/invoices?page=2&query=a+b");
});

it("axios cancels a request before dispatching its adapter", async () => {
	const controller = new AbortController();
	controller.abort();
	let called = false;
	try {
		await axios.get("/cancelled", {
			signal: controller.signal,
			adapter: async () => {
				called = true;
				throw new Error("dispatched");
			}
		});
		throw new Error("resolved");
	} catch (error) {
		expect(axios.isCancel(error)).toBe(true);
		expect(error.code).toBe("ERR_CANCELED");
	}
	expect(called).toBe(false);
});
