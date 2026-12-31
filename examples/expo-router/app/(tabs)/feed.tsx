import { Suspense, useEffect, useState } from "react";
import { Text } from "react-native";
import { renderFeed } from "../../actions/render-feed";

export default function FeedPage() {
	const [feed, setFeed] = useState<ReturnType<typeof renderFeed>>();
	// Requested after hydration: the static page has no server to call at build time.
	useEffect(() => setFeed(renderFeed()), []);
	return <Suspense fallback={<Text>Loading…</Text>}>{feed || <Text>Loading…</Text>}</Suspense>;
}
