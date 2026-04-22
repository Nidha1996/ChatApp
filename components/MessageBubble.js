import { Image, StyleSheet, Text, View } from "react-native";

export default function MessageBubble({ message, isUser, time }) {
  return (
    <View style={[
      styles.row,
      isUser ? styles.rowRight : styles.rowLeft
    ]}>
      
      {!isUser && (
        <Image
          source={{ uri: "https://i.pravatar.cc/40?img=3" }}
          style={styles.avatar}
        />
      )}

      <View style={[
        styles.bubble,
        isUser ? styles.userBubble : styles.botBubble
      ]}>
        <Text>{message}</Text>

        <View style={styles.bottomRow}>
          <Text style={styles.time}>{time}</Text>
          {isUser && <Text style={styles.tick}>✔✔</Text>}
        </View>
      </View>

      {isUser && (
        <Image
          source={{ uri: "https://i.pravatar.cc/40?img=5" }}
          style={styles.avatar}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginVertical: 5,
    paddingHorizontal: 10,
  },
  rowLeft: {
    justifyContent: "flex-start",
  },
  rowRight: {
    justifyContent: "flex-end",
  },
  bubble: {
    padding: 10,
    borderRadius: 12,
    maxWidth: "65%",
  },
  userBubble: {
    backgroundColor: "#DCF8C6",
  },
  botBubble: {
    backgroundColor: "#fff",
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginHorizontal: 5,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: 5,
  },
  time: {
    fontSize: 10,
    color: "gray",
  },
  tick: {
    fontSize: 12,
    marginLeft: 5,
    color: "gray",
  },
});