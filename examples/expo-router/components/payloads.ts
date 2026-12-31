import type { ReactNode } from "react";
import { createFromReadableStream } from "react-server-dom-webpack/client";
import { callServerRSC } from "expo-router/rsc/internal";

type Payload = { html: string; tree: Promise<ReactNode> };
type Lazy = { _init: (payload: unknown) => unknown; _payload: unknown };

const payloads = new Map<string, Payload>();

/** Waits for the async server components and the client components' chunks in a tree. */
const settle = async (node: unknown): Promise<void> => {
	if (Array.isArray(node)) {
		await Promise.all(node.map(settle));
	} else if (typeof node === "object" && node !== null) {
		if ("_init" in node) {
			const { _init, _payload } = node as Lazy;
			for (;;) {
				try {
					return await settle(_init(_payload));
				} catch (pending) {
					// a lazy node throws a promise until it is ready
					if (typeof (pending as PromiseLike<unknown>)?.then !== "function") return;
					await pending;
				}
			}
		}
		const { type, props } = node as { type?: unknown; props?: object };
		if (props) await Promise.all([settle(type), ...Object.values(props).map(settle)]);
	}
};

/**
 * Reads the server components in the page before React starts. If one had to wait while
 * the page hydrates, React would throw its HTML away and render it again.
 */
export const readPayloads = () =>
	Promise.all(
		[...document.querySelectorAll("script[data-server-component]")].map(async (script) => {
			const html = script.innerHTML;
			const { body } = new Response(JSON.parse(html));
			const { _value: value } = await createFromReadableStream<{ _value: ReactNode }>(body!, {
				callServer: callServerRSC
			});
			await settle(value);
			// React moves streamed HTML out of <div hidden id="S:…"> shortly after it arrives
			while (script.closest('[hidden][id^="S:"]')) {
				await new Promise((resolve) => setTimeout(resolve, 10));
			}
			// React reads a promise with these fields without waiting for it
			const tree = Object.assign(Promise.resolve(value), { status: "fulfilled", value });
			payloads.set(script.id, { html, tree });
		})
	);

export const getPayload = (id: string) => payloads.get(id);

export const findPayloadId = (prefix: string) =>
	[...payloads.keys()].find((id) => id.startsWith(prefix));

/** Showing the component again asks the server. */
export const deletePayload = (id: string) => void payloads.delete(id);
