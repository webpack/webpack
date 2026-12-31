import { Slot, Text, View } from "../../components/ui";
import { getPosts } from "../../lib/database";

/** A layout can be a server component too. Navigators go into a "use client" file it renders. */
export default async function SettingsLayout() {
	const posts = await getPosts();
	return (
		<View testID="settings">
			<Text>
				{posts.length} posts in the database of Node.js {process.version}
			</Text>
			<Slot />
		</View>
	);
}
