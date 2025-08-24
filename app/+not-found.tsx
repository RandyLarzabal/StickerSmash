import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function NotFound() {
  return (
    <>
    <Stack.Screen options={{ title: "Oops! Not found" }} />
      <View style={styles.container}>
        <Text style={styles.text}>404 - Page not found</Text>
        <Link href="/index" style={styles.button}>Go to home screen!</Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#fff",
  },
  button: {
    fontSize: 20,
    textDecorationLine: "underline",
    color: "#fff",
  },
});