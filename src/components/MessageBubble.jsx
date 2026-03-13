import { useState } from "react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";

function MessageBubble({ role, content, timestamp }) {
  const isUser = role === "user";
  const [copied, setCopied] = useState(false);
  const [showCopy, setShowCopy] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTime = (isoString) => {
    if (!isoString) return "";
    const date = new Date(isoString);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className={`flex items-end gap-2 lg:gap-3 py-1.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}
      onMouseEnter={() => setShowCopy(true)}
      onMouseLeave={() => setShowCopy(false)}
    >
      {/* Avatar */}
      {isUser ? (
        <div
          className="w-6 h-6 lg:w-8 lg:h-8 rounded-full flex items-center justify-center flex-shrink-0 mb-0.5 text-xs font-bold text-white"
          style={{ background: "linear-gradient(135deg, #ff4d5a, #ff8a6b)" }}
        >
          M
        </div>
      ) : (
        <div
          className="w-6 h-6 lg:w-8 lg:h-8 rounded-full flex items-center justify-center flex-shrink-0 mb-0.5"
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
      )}

      {/* Bubble container */}
      <div className="flex flex-col gap-1 max-w-[80%] lg:max-w-[70%]">
        {/* Message bubble */}
        <div className="relative group">
          <div
            className={`px-3 lg:px-4 py-2.5 lg:py-3 rounded-xl lg:rounded-2xl text-xs lg:text-sm leading-relaxed ${
              isUser ? "rounded-br-sm" : "rounded-bl-sm"
            }`}
            style={
              isUser
                ? {
                    background: "linear-gradient(135deg, #ff4d5a, #ff8a6b)",
                    color: "white",
                    boxShadow: "0 4px 20px rgba(255,77,90,0.25)",
                  }
                : {
                    background: "linear-gradient(180deg, rgba(26,10,12,0.95) 0%, rgba(18,8,10,0.95) 100%)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#e2e8f0",
                    boxShadow: "0 2px 14px rgba(0,0,0,0.22)",
                  }
            }
          >
            {isUser ? (
              content
            ) : (
              <ReactMarkdown
                components={{
                  p: ({ children }) => <p style={{ marginBottom: '6px', lineHeight: '1.4' }}>{children}</p>,
                  ul: ({ children }) => <ul style={{ listStyleType: 'disc', paddingLeft: '14px', marginTop: '6px', marginBottom: '6px' }}>{children}</ul>,
                  ol: ({ children }) => <ol style={{ listStyleType: 'decimal', paddingLeft: '14px', marginTop: '6px', marginBottom: '6px' }}>{children}</ol>,
                  li: ({ children }) => <li style={{ marginBottom: '3px', fontSize: window.innerWidth < 1024 ? '11px' : '14px' }}>{children}</li>,
                  code: ({ inline, children }) =>
                    inline ? (
                      <code style={{ padding: '2px 4px', backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: '3px', fontSize: window.innerWidth < 1024 ? '10px' : '12px', fontFamily: 'monospace' }}>{children}</code>
                    ) : (
                      <pre style={{ padding: window.innerWidth < 1024 ? '8px' : '12px', backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: '6px', fontSize: window.innerWidth < 1024 ? '10px' : '12px', fontFamily: 'monospace', overflowX: 'auto', margin: '6px 0' }}>
                        <code>{children}</code>
                      </pre>
                    ),
                  strong: ({ children }) => <strong style={{ fontWeight: '600', color: 'white' }}>{children}</strong>,
                }}
              >
                {content}
              </ReactMarkdown>
            )}
          </div>

          {/* Copy button */}
          {!isUser && showCopy && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={handleCopy}
              className="absolute -top-1.5 lg:-top-2 -right-1.5 lg:-right-2 w-6 h-6 lg:w-7 lg:h-7 rounded-md lg:rounded-lg flex items-center justify-center backdrop-blur-sm transition-colors"
              style={{
                background: "rgba(20,18,20,0.9)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
              title="Copy message"
            >
              {copied ? (
                <svg width="10" height="10" className="lg:w-3 lg:h-3" viewBox="0 0 24 24" fill="none">
                  <path d="M20 6L9 17l-5-5" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg width="10" height="10" className="lg:w-3 lg:h-3" viewBox="0 0 24 24" fill="none">
                  <rect x="9" y="9" width="13" height="13" rx="2" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </motion.button>
          )}
        </div>

        {/* Timestamp */}
        {timestamp && (
          <span
            className={`text-[10px] lg:text-xs text-gray-600 px-1 ${isUser ? "text-right" : "text-left"}`}
          >
            {formatTime(timestamp)}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default MessageBubble;
