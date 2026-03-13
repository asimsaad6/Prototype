import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Sidebar({ handleNewChat, chatHistory, setChats, setCurrentChatId, setSidebarOpen }) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeChatId, setActiveChatId] = useState(null);

  return (
    <motion.aside
      animate={{ width: collapsed ? 68 : 260 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="flex flex-col h-full flex-shrink-0 relative overflow-hidden w-64 lg:w-auto"
          style={{
            background: "linear-gradient(180deg, rgba(24,8,10,0.98) 0%, rgba(17,7,8,0.98) 60%, rgba(14,6,7,0.99) 100%)",
            borderRight: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3.5 pt-4 pb-3 flex-shrink-0">
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2.5 overflow-hidden"
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "linear-gradient(135deg, #ff4d5a, #ff8a6b)",
                  boxShadow: "0 4px 16px rgba(255,77,90,0.4)",
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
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
                <p className="text-sm font-bold text-white leading-none tracking-tight">
                  MSME AI
                </p>
                <p className="text-xs text-red-400/70 mt-0.5">Assistant</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2">
          {/* Close button for mobile */}
          <button
            onClick={() => setSidebarOpen?.(false)}
            className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          
          {/* Collapse toggle - hidden on mobile */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex w-8 h-8 rounded-lg items-center justify-center text-gray-500 hover:text-white transition-colors flex-shrink-0"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path
                d={collapsed ? "M9 18l6-6-6-6" : "M15 18l-6-6 6-6"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.button>
        </div>
      </div>

      {/* New Chat Button */}
      <div className="px-3 pb-3 flex-shrink-0">
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: "0 6px 28px rgba(99,102,241,0.45)" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            handleNewChat();
            setActiveChatId(null);
            setSidebarOpen?.(false); // Close sidebar on mobile after new chat
          }}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-semibold text-white transition-all"
          style={{
            background: "linear-gradient(135deg, #ff4d5a 0%, #ff8a6b 100%)",
            boxShadow: "0 4px 20px rgba(255,77,90,0.3)",
          }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden whitespace-nowrap"
              >
                New Chat
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "rgba(255,255,255,0.05)", margin: "0 12px" }} />

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto py-3 px-2" style={{ scrollbarWidth: "none" }}>
        <AnimatePresence>
          {!collapsed && chatHistory.length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="text-xs text-gray-600 px-2 pb-2 uppercase tracking-widest font-semibold">
                Recent
              </p>
              {chatHistory.map((chat) => (
                <motion.button
                  key={chat.id}
                  whileHover={{ x: 3 }}
                  onClick={() => {
                    setChats(chat.messages);
                    setCurrentChatId(chat.id);
                    setActiveChatId(chat.id);
                  }}
                  className={`w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors truncate mb-0.5 ${
                    activeChatId === chat.id
                      ? "bg-red-500/15 text-white border border-red-500/30"
                      : "text-gray-500 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 opacity-50">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="truncate">{chat.title}</span>
                </motion.button>
              ))}
            </motion.div>
          )}
          {!collapsed && chatHistory.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-28 gap-2"
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,77,90,0.12)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="#ff4d5a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-xs text-gray-700 text-center leading-relaxed max-w-[140px]">
                Your conversations will appear here
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "rgba(255,255,255,0.05)", margin: "0 12px" }} />

      {/* User Profile */}
      <div className="p-3 flex-shrink-0">
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-white/5 cursor-pointer transition-colors group">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
            style={{ background: "linear-gradient(135deg, #ff4d5a, #ff8a6b)" }}
          >
            M
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white/90 truncate leading-none">Mohammed Qadeer</p>
                <p className="text-xs text-red-400/60 mt-0.5">Free Plan</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}

export default Sidebar;