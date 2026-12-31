import { Link, useLoaderData } from "expo-router";
import { Text, View } from "react-native";
import { getPosts } from "../../../lib/database";

/** Runs on the server; webpack drops it and the database from the client bundle. */
export async function loader() {
	return (await getPosts()).map(({ id, title }) => ({ id, title }));
}

export default function Posts() {
	const posts = useLoaderData<typeof loader>();
	return (
		<View>
			<Text role="heading">Posts</Text>
			{posts.map(({ id, title }) => (
				<Link key={id} href={{ pathname: "/posts/[id]", params: { id } }}>
					{title}
				</Link>
			))}
		</View>
	);
}
