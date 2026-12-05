// The main thread creates the shared memory; a worker receives it.
export const memory =
	typeof window !== "undefined"
		? new WebAssembly.Memory({ initial: 1, maximum: 1, shared: true })
		: await new Promise((resolve) => {
				self.addEventListener("message", (event) => resolve(event.data), {
					once: true
				});
			});
