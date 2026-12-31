import { useLoaderData, useLocalSearchParams } from "expo-router";
import type { LoaderFunction } from "expo-server";
import { Text, View } from "react-native";
import { getPost } from "../../../lib/database";

/** One HTML file is written at build time for each entry. */
export function generateStaticParams() {
	return [{ id: "1" }, { id: "2" }];
}

/** Rendered into `<head>`, on the server only. */
export function generateMetadata(_request: unknown, { id }: { id: string }) {
	return { title: `Post ${id}` };
}

export const loader: LoaderFunction<{ title: string }> = async (_request, { id }) => {
	const post = await getPost(String(id));
	return { title: post ? post.title : "Unknown post" };
};

export default function PostPage() {
	const { id } = useLocalSearchParams<"/posts/[id]">();
	const { title } = useLoaderData<typeof loader>();
	return (
		<View testID="post">
			<Text role="heading">{title}</Text>
			<Text>Post id: {id}</Text>
		</View>
	);
}
