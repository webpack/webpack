import { Text } from "react-native";
import { renderFeed } from "../../actions/render-feed";
import { ServerComponent } from "../../components/server-component";

export default function FeedPage() {
	return <ServerComponent id="feed" render={renderFeed} fallback={<Text>Loading…</Text>} />;
}
