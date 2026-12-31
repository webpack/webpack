"use client";

import { useState, useTransition } from "react";
import { Pressable, Text } from "react-native";
import { likePost } from "../actions/likes";

export function LikeButton({ id }: { id: string }) {
	const [likes, setLikes] = useState(0);
	const [isPending, startTransition] = useTransition();
	return (
		<Pressable
			testID={`like-${id}`}
			disabled={isPending}
			onPress={() => startTransition(async () => setLikes(await likePost(id)))}
		>
			<Text>Likes: {likes}</Text>
		</Pressable>
	);
}
