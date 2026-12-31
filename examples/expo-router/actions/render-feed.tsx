"use server";

import { Suspense } from "react";
import { LikeButton } from "../components/like-button";
import { Link, Text, View } from "../components/ui";
import { getPosts } from "../lib/database";

/** An async server component: it reads the database and never ships to the browser. */
async function Feed() {
	const posts = await getPosts();
	return posts.map((post) => (
		<View key={post.id} testID={`feed-${post.id}`}>
			<Link href={{ pathname: "/posts/[id]", params: { id: post.id } }}>{post.title}</Link>
			<LikeButton id={post.id} />
		</View>
	));
}

export async function renderFeed() {
	return (
		<View testID="feed">
			<Text>Rendered on Node.js {process.version}</Text>
			<Suspense fallback={<Text>Loading posts…</Text>}>
				<Feed />
			</Suspense>
		</View>
	);
}
