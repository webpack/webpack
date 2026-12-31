import { Suspense } from "react";
import { LikeButton } from "../../components/like-button";
import { Link, Text, View } from "../../components/ui";
import { getPosts } from "../../lib/database";

async function Posts() {
	const posts = await getPosts();
	return posts.map((post) => (
		<View key={post.id} testID={`feed-${post.id}`}>
			<Link href={{ pathname: "/posts/[id]", params: { id: post.id } }}>{post.title}</Link>
			<LikeButton id={post.id} />
		</View>
	));
}

/** `async` makes a page a server component: it reads the database and never ships to the browser. */
export default async function FeedPage() {
	return (
		<View testID="feed">
			<Text>Rendered on Node.js {process.version}</Text>
			<Suspense fallback={<Text>Loading posts…</Text>}>
				<Posts />
			</Suspense>
		</View>
	);
}
