import { Link } from "expo-router";
import Head from "expo-router/head";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Home() {
	const [count, setCount] = useState(0);
	return (
		<View style={styles.container}>
			<Head>
				<title>Expo Router on webpack</title>
			</Head>
			<Text role="heading">Expo Router on webpack</Text>
			<Pressable testID="counter" onPress={() => setCount(count + 1)}>
				<Text>Count: {count}</Text>
			</Pressable>
			{/* `href` is checked against the files in app/: a typo fails `npm run typecheck` */}
			<Link testID="post-link" href={{ pathname: "/posts/[id]", params: { id: "2" } }}>
				Second post
			</Link>
			<Link testID="account-link" href="/settings/account">
				Account
			</Link>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { gap: 12, padding: 24 }
});
