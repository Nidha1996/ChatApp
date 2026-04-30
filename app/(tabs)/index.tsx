import Constants from "expo-constants";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { FlatList, KeyboardAvoidingView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChatHeader from "../../components/ChatHeader";
import ChatInput from "../../components/ChatInput";
import MessageBubble from "../../components/MessageBubble";
import TypingIndicator from "../../components/TypingIndicator";
import { auth } from "../../firebase/firebase";

export default function App() {
   const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u:any) => {
      return setUser(u);
    });

    console.log("user",user);
    
    return unsub;
  }, []);
  const API_KEY =
  Constants.expoConfig?.extra?.SAMBANOVA_KEY ??
  Constants.manifest?.extra?.SAMBANOVA_KEY;
  const [messages, setMessages] = useState<Array<{ id: string; text: string; user: boolean;time:any }>>([]);

  const [input, setInput] = useState("");
  console.log("input",input);

  const [chatHistory, setChatHistory] = useState([
      {
        role: "system",
        content: "You are a friendly assistant. Keep replies short."
      }
    ]);
      
  const [typing, setTyping] = useState(false);

 
  const getTime = () => {
    const now = new Date();
    return now.getHours() + ":" + now.getMinutes();
  };

  const sendMessage = async () => {
  if (!input) return;

  // 👤 UI message
  const userMessage = {
    id: Date.now().toString(),
    text: input,
    user: true,
    time: getTime(),
  };

  setMessages(prev => [...prev, userMessage]);
  setTyping(true);

  // 🧠 Update chat history
  const newHistory = [
    ...chatHistory,
    { role: "user", content: input }
  ];
  setChatHistory(newHistory);

  
  try {
    const res = await fetch("https://api.sambanova.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY }`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "Meta-Llama-3.3-70B-Instruct",
        messages: newHistory // ✅ full history
      })
    });

    const data = await res.json();

    console.log("data",data);
    
    const botReply = data.choices[0].message.content;

    // 🤖 Save AI reply in history
    setChatHistory(prev => [
      ...prev,
      { role: "assistant", content: botReply }
    ]);

    // 🤖 Show in UI
    const botMessage = {
      id: Date.now().toString(),
      text: botReply,
      user: false,
      time: getTime(),
    };

    setMessages(prev => [...prev, botMessage]);

  } catch (error) {
    console.log(error);
  }

  setTyping(false);
  setInput("");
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