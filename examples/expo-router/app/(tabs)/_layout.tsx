import { Tabs } from "expo-router";

export default function TabsLayout() {
	return (
		<Tabs>
			<Tabs.Screen name="index" options={{ title: "Home" }} />
			<Tabs.Screen name="posts/index" options={{ title: "Posts" }} />
			<Tabs.Screen name="feed" options={{ title: "Server components" }} />
			<Tabs.Screen name="posts/[id]" options={{ href: null, title: "Post" }} />
		</Tabs>
	);
}
