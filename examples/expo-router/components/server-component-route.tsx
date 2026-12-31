import { useSyncExternalStore, type ReactNode } from "react";
import { useLocalSearchParams } from "expo-router";
import { findPayloadId } from "./payloads";
import { ServerComponent } from "./server-component";

type Props = { name: string; page: (params: object) => Promise<ReactNode> };

const subscribe = () => () => {};

/** A static file for every value of `[id]` is built with "[id]" as the value. */
const isPlaceholder = (params: object) =>
	Object.entries(params).some(([key, value]) =>
		[`[${key}]`, `[...${key}]`].includes(String(value))
	);

/** Stands in for a server component page, see scripts/server-component-routes.js. */
export function ServerComponentRoute({ name, page }: Props) {
	const params = useLocalSearchParams();
	const current = `${name} ${JSON.stringify(params)}`;
	// The first render in the browser has to show what the HTML has, even if that was
	// built for other parameters. React then renders again with the current ones.
	const id = useSyncExternalStore(
		subscribe,
		() => current,
		() => {
			if (typeof window !== "undefined") return findPayloadId(`${name} `);
			return isPlaceholder(params) ? undefined : current;
		}
	);
	return id && <ServerComponent key={id} id={id} render={() => page(params)} />;
}
