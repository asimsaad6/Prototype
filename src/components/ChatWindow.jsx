import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MessageBubble from "./MessageBubble";

const SUGGESTIONS = [
  { icon: "📊", title: "Analyze my finances", desc: "Get insights on cash flow and expenses" },
  { icon: "📋", title: "Help with business plan", desc: "Structure your MSME business plan" },
  { icon: "💰", title: "Loan eligibility check", desc: "Explore MSME loan options and criteria" },
  { icon: "📈", title: "Growth strategies", desc: "Scale your small business effectively" },
];

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 lg:gap-3 px-3 lg:px-4 py-2">
      <div
        className="w-6 h-6 lg:w-8 lg:h-8 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: "linear-gradient(135deg, #ff4d5a, #ff8a6b)" }}
      >
        <svg width="10" height="10" className="lg:w-[13px] lg:h-[13px]" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L2 7l10 5 10-5-10-5z"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div
        className="px-3 lg:px-4 py-2.5 lg:py-3 rounded-xl lg:rounded-2xl rounded-bl-sm"
        style={{
          background: "linear-gradient(180deg, rgba(26,10,12,0.95) 0%, rgba(18,8,10,0.95) 100%)",
          border: "1px solid rgba(255,255,255,0.09)",
        }}
      >
        <div className="flex gap-1 lg:gap-1.5 items-center h-3 lg:h-4">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: 0.55,
                repeat: Infinity,
                delay: i * 0.14,
                ease: "easeInOut",
              }}
              className="w-1 h-1 lg:w-1.5 lg:h-1.5 rounded-full bg-red-400"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatWindow({ chats, isTyping, onSuggestClick }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto relative">
      {chats.length === 0 ? (
        /* ── Welcome / Empty State ── */
        <div className="flex flex-col items-center justify-center h-full px-4 lg:px-6 py-8 lg:py-12">
          {/* Animated glowing orb */}
          <motion.div
            animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="relative mb-6 lg:mb-7"
          >
            <div
              className="w-12 h-12 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center glow-pulse"
              style={{
                background: "linear-gradient(135deg, #ff4d5a, #ff8a6b)",
                boxShadow: "0 0 40px rgba(255,77,90,0.45)",
              }}
            >
              <svg width="20" height="20" className="lg:w-[26px] lg:h-[26px]" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            {/* Blur glow */}
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                background: "linear-gradient(135deg, #ff4d5a, #ff8a6b)",
                filter: "blur(20px)",
                opacity: 0.25,
                zIndex: -1,
              }}
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl lg:text-2xl xl:text-3xl font-bold text-center mb-2 gradient-text"
          >
            How can I help you today?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="text-gray-500 text-xs lg:text-sm text-center max-w-xs lg:max-w-sm mb-8 lg:mb-10 leading-relaxed px-4"
          >
            Your intelligent MSME business assistant. Ask anything about growing,
            funding, or managing your business.
          </motion.p>

          {/* Suggestion cards grid */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-sm lg:max-w-lg"
          >
            {SUGGESTIONS.map((s, i) => (
              <motion.button
                key={i}
                whileHover={{
                  scale: 1.02,
                  y: -2,
                  boxShadow: "0 8px 28px rgba(255,77,90,0.2)",
                }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSuggestClick?.(s.title)}
                className="text-left p-3 lg:p-4 rounded-2xl transition-all"
                style={{
                  background: "linear-gradient(180deg, rgba(26,10,12,0.95) 0%, rgba(18,8,10,0.95) 100%)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 2px 16px rgba(0,0,0,0.28)",
                }}
              >
                <div className="text-xl lg:text-2xl mb-2 lg:mb-2.5">{s.icon}</div>
                <p className="text-xs lg:text-sm font-semibold text-white/90 mb-1 leading-snug">
                  {s.title}
                </p>
                <p className="text-[10px] lg:text-xs text-gray-600 leading-relaxed">{s.desc}</p>
              </motion.button>
            ))}
          </motion.div>
        </div>
      ) : (
        /* ── Message thread ── */
        <div className="max-w-3xl mx-auto px-3 lg:px-4 py-4 lg:py-6">
          <AnimatePresence initial={false}>
            {chats.map((chat, index) => (
              <MessageBubble
                key={index}
                role={chat.role}
                content={chat.content}
                timestamp={chat.timestamp}
              />
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <TypingIndicator />
            </motion.div>
          )}

          <div ref={bottomRef} className="h-4" />
        </div>
      )}
    </div>
  );
}

export default ChatWindow;
