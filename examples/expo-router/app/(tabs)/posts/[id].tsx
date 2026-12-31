import { Link, Text, View } from "../../../components/ui";
import { getPost } from "../../../lib/database";

/** One HTML file is written at build time for each entry. */
export function generateStaticParams() {
	return [{ id: "1" }, { id: "2" }];
}

/** Rendered into `<head>`, on the server only. */
export function generateMetadata(_request: unknown, { id }: { id: string }) {
	return { title: `Post ${id}` };
}

/** A server component gets the parameters as props. They come from the browser, so check them. */
export default async function PostPage({ id }: { id: string }) {
	const post = await getPost(String(id));
	return (
		<View testID={`post-${id}`}>
			<Text role="heading">{post ? post.title : "Unknown post"}</Text>
			<Text>Post id: {id}</Text>
			<Link
				testID="next-post"
				href={{ pathname: "/posts/[id]", params: { id: String(Number(id) + 1) } }}
			>
				Next post
			</Link>
		</View>
	);
}
