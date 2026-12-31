import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Account() {
	return (
		<View>
			<Text testID="account">Refresh this nested route: the scripts still load.</Text>
			<Link testID="privacy-link" href="/settings/privacy">
				Privacy
			</Link>
		</View>
	);
}
