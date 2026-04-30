import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function ChatInput({ input, setInput, sendMessage }) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="Message"
        placeholderTextColor="#999"
      />
      <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
        <Text style={styles.sendText}>➤</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 10,
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 20,
  },
  sendBtn: {
    marginLeft: 10,
    backgroundColor: "#075E54",
    padding: 10,
    borderRadius: 50,
  },
  sendText: {
    color: "#fff",
    fontSize: 16,
  },
});