import { StyleSheet, Text, View } from "react-native";

export default function TypingIndicator() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>AI is typing...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    marginLeft: 10,
  },
  text: {
    fontStyle: "italic",
    color: "gray",
  },
});