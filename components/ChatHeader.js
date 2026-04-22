import { StyleSheet, Text, View } from "react-native";

export default function ChatHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.name}>AI Assistant</Text>
      <Text style={styles.status}>online</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 15,
    backgroundColor: "#075E54",
  },
  name: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  status: {
    color: "#fff",
    fontSize: 12,
  },
});