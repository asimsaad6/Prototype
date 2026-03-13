import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import { motion } from "framer-motion";

function App() {
  const [isTyping, setIsTyping] = useState(false);
  const [chats, setChats] = useState([]);
  const [input, setInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNewChat = () => {
    if (chats.length > 0) {
      const title =
        (chats.find((c) => c.role === "user")?.content?.slice(0, 32) ?? "New Chat") + "...";
      setChatHistory((prev) => [
        { id: Date.now(), title, messages: [...chats] },
        ...prev,
      ]);
    }
    setChats([]);
    setCurrentChatId(null);
  };

  const handleSend = (message) => {
    const text = message ?? input;
    if (!text.trim()) return;

    const timestamp = new Date().toISOString();
    setChats((prev) => [...prev, { role: "user", content: text, timestamp }]);
    setInput("");
    setIsTyping(true);

    // Simulate streaming response
    setTimeout(() => {
      const fullResponse =
        "This is a **demo response**. Connect your backend API to get real AI-powered answers for your MSME business queries.\n\nHere's what I can help with:\n- Financial planning\n- Business strategy\n- Loan applications\n- Growth advice";

      const words = fullResponse.split(" ");
      let streamedText = "";

      setChats((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "",
          timestamp: new Date().toISOString(),
          streaming: true,
        },
      ]);
      setIsTyping(false);

      // Stream words gradually
      words.forEach((word, index) => {
        setTimeout(() => {
          streamedText += (index > 0 ? " " : "") + word;
          setChats((prev) => {
            const updated = [...prev];
            const lastMsg = updated[updated.length - 1];
            if (lastMsg.role === "assistant") {
              lastMsg.content = streamedText;
              if (index === words.length - 1) {
                delete lastMsg.streaming;
              }
            }
            return updated;
          });
        }, index * 50);
      });
    }, 800);
  };

  return (
    <motion.div
      className="flex h-screen overflow-hidden relative"
      style={{
        background:
          "radial-gradient(700px 380px at 50% 8%, rgba(255,120,105,0.22), rgba(255,120,105,0) 60%), radial-gradient(420px 240px at 20% 85%, rgba(255,77,90,0.18), rgba(255,77,90,0) 65%), linear-gradient(135deg, #120506 0%, #1a0709 40%, #2a0c10 100%)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:relative z-50 transition-transform duration-300`}>
        <Sidebar
          handleNewChat={handleNewChat}
          chatHistory={chatHistory}
          setChats={setChats}
          setCurrentChatId={setCurrentChatId}
          setSidebarOpen={setSidebarOpen}
        />
      </div>

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 w-full">
        {/* Top header */}
        <div
          className="flex items-center justify-between px-4 lg:px-6 py-3 lg:py-3.5 flex-shrink-0"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="flex items-center gap-3">
            {/* Mobile menu button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            
            <div
              className="w-6 h-6 lg:w-7 lg:h-7 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #ff4d5a, #ff8a6b)",
                boxShadow: "0 0 16px rgba(255,77,90,0.35)",
              }}
            >
              <svg width="11" height="11" className="lg:w-[13px] lg:h-[13px]" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <p className="text-xs lg:text-sm font-semibold text-white/90 leading-none">
                MSME Business Assistant
              </p>
              <p className="text-[10px] lg:text-xs text-gray-500 mt-0.5">Powered by AI</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5 lg:h-2 lg:w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 lg:h-2 lg:w-2 bg-emerald-400" />
            </span>
            <span className="text-[10px] lg:text-xs text-gray-500 font-medium">Online</span>
          </div>
        </div>

        {/* Chat window */}
        <ChatWindow
          chats={chats}
          isTyping={isTyping}
          onSuggestClick={(text) => handleSend(text)}
        />

        {/* Input */}
        <ChatInput
          input={input}
          setInput={setInput}
          handleSend={handleSend}
        />
      </div>
    </motion.div>
  );
}

export default App;