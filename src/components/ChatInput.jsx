import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

function ChatInput({ input, setInput, handleSend }) {
  const textareaRef = useRef(null);
  const [focused, setFocused] = useState(false);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = "auto";
      ta.style.height = Math.min(ta.scrollHeight, 160) + "px";
    }
  }, [input]);

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const canSend = input.trim().length > 0;

  return (
    <div className="flex-shrink-0 px-3 lg:px-4 pb-4 lg:pb-5 pt-2">
      <div className="max-w-3xl mx-auto">
        {/* Input container */}
        <div
          className="relative flex items-end gap-2 lg:gap-2.5 rounded-xl lg:rounded-2xl px-3 lg:px-4 py-2.5 lg:py-3 transition-all duration-200"
          style={{
            background: "linear-gradient(180deg, rgba(24,9,11,0.96) 0%, rgba(16,7,9,0.96) 100%)",
            border: focused
              ? "1px solid rgba(255,77,90,0.55)"
              : "1px solid rgba(255,255,255,0.1)",
            boxShadow: focused
              ? "0 0 0 3px rgba(255,77,90,0.12), 0 8px 32px rgba(0,0,0,0.3)"
              : "0 4px 24px rgba(0,0,0,0.25)",
            backdropFilter: "blur(12px)",
          }}
        >
          {/* Textarea */}
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
              placeholder="Ask anything about your MSME..."
            className="flex-1 bg-transparent outline-none resize-none text-sm text-white/90 placeholder-gray-600 leading-relaxed py-0.5"
            style={{ maxHeight: "160px" }}
          />

          {/* Send button */}
          <motion.button
            whileHover={canSend ? { scale: 1.08 } : {}}
            whileTap={canSend ? { scale: 0.93 } : {}}
            onClick={() => handleSend()}
            disabled={!canSend}
            className="flex items-center justify-center w-8 h-8 lg:w-9 lg:h-9 rounded-lg lg:rounded-xl flex-shrink-0 transition-all duration-200"
            style={
              canSend
                ? {
                    background: "linear-gradient(135deg, #ff4d5a, #ff8a6b)",
                    boxShadow: "0 4px 18px rgba(255,77,90,0.45)",
                  }
                : {
                    background: "rgba(255,77,90,0.12)",
                    cursor: "default",
                  }
            }
          >
            <svg
              width="13"
              height="13"
              className="lg:w-[15px] lg:h-[15px]"
              viewBox="0 0 24 24"
              fill="none"
              style={{ opacity: canSend ? 1 : 0.35 }}
            >
              <path
                d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.button>
        </div>

        {/* Hint */}
        <p className="text-center text-[10px] lg:text-xs text-gray-700 mt-2">
          <span className="text-gray-600 font-medium">Enter</span> to send ·{" "}
          <span className="text-gray-600 font-medium">Shift + Enter</span> for new line
        </p>
      </div>
    </div>
  );
}

export default ChatInput;
