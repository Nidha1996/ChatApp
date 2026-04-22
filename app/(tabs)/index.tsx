import { useState } from "react";
import { FlatList, KeyboardAvoidingView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChatHeader from "../../components/ChatHeader";
import ChatInput from "../../components/ChatInput";
import MessageBubble from "../../components/MessageBubble";
import TypingIndicator from "../../components/TypingIndicator";

export default function App() {
  const [messages, setMessages] = useState<Array<{ id: string; text: string; user: boolean;time:any }>>([]);

  const [input, setInput] = useState("");
  console.log("input",input);
  
  const [typing, setTyping] = useState(false);

 
  const getTime = () => {
    const now = new Date();
    return now.getHours() + ":" + now.getMinutes();
  };


 const sendMessage = async () => {
      if (!input) return;

      // 👤 User message
      const userMessage = {
        id: Date.now().toString(),
        text: input,
        user: true,
        time: getTime(),
      };

      setMessages(prev => [...prev, userMessage]);
      setTyping(true);

      // ⏳ simulate typing delay (like real chat)
      setTimeout(() => {

        // 🤖 Get reply from your logic
        const reply = getBotReply(input);

        const botMessage = {
          id: Date.now().toString() + "_bot",
          text: reply,
          user: false,
          time: getTime(),
        };

        setMessages(prev => [...prev, botMessage]);
        setTyping(false);

      }, 1000); // 1 sec delay

      setInput("");
  };

  const getBotReply = (input:any) => {
      const text = input.toLowerCase();

      if (text.includes("hello") || text.includes("hi")) {
        return "Hello! 😊 How can I help you?";
      }

      if (text.includes("price") || text.includes("cost")) {
        return "Our price starts from ₹499";
      }

      if (text.includes("schedule")) {
        return "Your schedule is available in the dashboard 📅";
      }

      if (text.includes("bye")) {
        return "Goodbye! Have a nice day 👋";
      }

      // Malayalam support
      if (text.includes("ഹലോ")) {
        return "ഹലോ! എങ്ങനെ സഹായിക്കാം?";
      }

      return "Sorry, I didn’t understand that. 🤔";
};

  return (
  <SafeAreaView style={{ flex: 1 }}>
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      
      <ChatHeader />

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MessageBubble
            message={item.text}
            isUser={item.user}
            time={item.time}
          />
        )}
      />

        {typing && <TypingIndicator />}

      <ChatInput input={input} setInput={setInput} sendMessage={sendMessage} />

    </KeyboardAvoidingView>
  </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ECE5DD", // WhatsApp background
  },
});