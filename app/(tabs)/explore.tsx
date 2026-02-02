import { StyleSheet, Text, View } from "react-native";

export default function ExploreScreen() {
return (
<View style={styles.explore_view}>
<Text style={styles.explore_text}>This is Explore Screen</Text>
</View>
);
}
const styles = StyleSheet.create({
explore_view: {
flex: 1,
alignItems: "center"
,
justifyContent: "center"
,

backgroundColor: "#FF0000",
},
explore_text: {
fontSize: 20,
color: "#00ff00",
},
});