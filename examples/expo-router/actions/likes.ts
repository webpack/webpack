"use server";

const likes = new Map<string, number>();

/** A server function: the browser sends a POST request and gets the return value. */
export async function likePost(id: string): Promise<number> {
	const count = (likes.get(id) || 0) + 1;
	likes.set(id, count);
	return count;
}
