import { getPost } from "../../../lib/database";

export async function GET(_request: Request, { id }: { id: string }) {
	const post = await getPost(id);
	return post
		? Response.json({ id: post.id, title: post.title })
		: Response.json({ error: "Not found" }, { status: 404 });
}

export async function POST(request: Request, { id }: { id: string }) {
	return Response.json({ id, received: await request.json() }, { status: 201 });
}
