import { useSyncExternalStore, type ReactNode } from "react";
import { useLocalSearchParams } from "expo-router";
import { findPayloadId } from "./payloads";
import { ServerComponent } from "./server-component";

type Props = { name: string; render: (params: object) => Promise<ReactNode> };

const subscribe = () => () => {};

/** Stands in for a server component page, see scripts/server-component-routes.js. */
export function ServerComponentPage({ name, render }: Props) {
	const params = useLocalSearchParams();
	const current = `${name} ${JSON.stringify(params)}`;
	// The first render in the browser has to show what the HTML has, even if that was
	// built without the query. React then renders again with the current parameters.
	const id = useSyncExternalStore(
		subscribe,
		() => current,
		() => (typeof window !== "undefined" && findPayloadId(`${name} `)) || current
	);
	return <ServerComponent key={id} id={id} render={() => render(params)} />;
}

/**
 * The same for a layout. It gets no parameters and stays when the user navigates below it,
 * so that navigators and pages in it keep their state.
 */
export function ServerComponentLayout({ name, render }: Props) {
	return <ServerComponent id={name} render={() => render({})} />;
}
