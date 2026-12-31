import { Suspense, startTransition, use, useEffect, useState, type ReactNode } from "react";
import { deletePayload, getPayload } from "./payloads";

type Tree = Promise<ReactNode> & { payload?: Promise<string> };
type Props = { id: string; render: () => Promise<ReactNode>; fallback?: ReactNode };
type Store = { tree?: Tree; html?: string };

function Content({ id, store, render }: { store: Store } & Props) {
	if (!store.tree) Object.assign(store, getPayload(id) || { tree: render() });
	const tree = use(store.tree!);
	if (store.tree!.payload) {
		// only on the server; "<" could end the script early
		store.html = JSON.stringify(use(store.tree!.payload)).replace(/</g, "\\u003c");
	}
	useEffect(() => deletePayload(id), [id]);
	return (
		<>
			{tree}
			{store.html && (
				<script
					id={id}
					type="application/json"
					data-server-component=""
					dangerouslySetInnerHTML={{ __html: store.html }}
				/>
			)}
		</>
	);
}

/**
 * Shows the server component that a "use server" function returns. It is part of the
 * HTML on the first load and requested when the user navigates to it.
 * `id` links the two and is unique on the page: `useId` differs because Expo's server
 * renders the document, while the browser only hydrates `#root`.
 */
export function ServerComponent({ id, render, fallback }: Props) {
	const [store, setStore] = useState<Store>({});
	useEffect(() => {
		if (process.env.NODE_ENV !== "development") return;
		// sent by runtime/hot.js after a server component changed
		const update = () => startTransition(() => setStore({ tree: render() }));
		window.addEventListener("server-components-update", update);
		return () => window.removeEventListener("server-components-update", update);
	}, [render]);
	return (
		<Suspense fallback={fallback}>
			<Content id={id} store={store} render={render} />
		</Suspense>
	);
}
