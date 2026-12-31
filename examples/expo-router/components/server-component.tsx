import { Suspense, use, useState, type ReactNode } from "react";

type Props = { id: string; render: () => Promise<ReactNode>; fallback?: ReactNode };

function Content({ store, render }: { store: { tree?: Promise<ReactNode> } } & Pick<Props, "render">) {
	return use((store.tree ??= render()));
}

/** iOS and Android: requests the server component when it is first shown. */
export function ServerComponent({ render, fallback }: Props) {
	const [store] = useState({});
	return (
		<Suspense fallback={fallback}>
			<Content store={store} render={render} />
		</Suspense>
	);
}
