// Stands in for a database. Only loaders, API routes and server components import it.
export type Post = { id: string; title: string; body: string };

const posts: Post[] = [
	{ id: "1", title: "Bundled by webpack", body: "SECRET_ROW_1 stays on the server." },
	{ id: "2", title: "Rendered by Expo", body: "SECRET_ROW_2 stays on the server." }
];

export const getPosts = async (): Promise<Post[]> => posts;

export const getPost = async (id: string): Promise<Post | undefined> =>
	posts.find((post) => post.id === id);
