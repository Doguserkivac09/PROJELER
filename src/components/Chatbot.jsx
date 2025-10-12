import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Merhaba! 👋 Kuşadası hakkında ne öğrenmek istersin?",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = { sender: "user", text: input };
    setMessages([
      ...messages,
      newMessage,
      {
        sender: "bot",
        text: "Güzel soru! 😊 Şu anda bilgi sistemim geliştiriliyor.",
      },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Penceresi */}
      {isOpen && (
        <div className="w-80 h-96 bg-white rounded-2xl shadow-2xl border border-sky-200 flex flex-col overflow-hidden animate-fadeInUp">
          {/* Üst Bar */}
          <div className="bg-gradient-to-r from-sky-500 to-blue-600 text-white px-4 py-3 flex justify-between items-center">
            <h3 className="font-semibold text-lg">Tripora Asistanı</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:scale-110 transition-transform"
            >
              <X size={22} />
            </button>
          </div>

          {/* Mesaj Alanı */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-sky-50/40">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`px-3 py-2 rounded-xl text-sm max-w-[75%] ${
                    msg.sender === "user"
                      ? "bg-sky-500 text-white rounded-br-none"
                      : "bg-white text-gray-800 border border-sky-100 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Giriş Alanı */}
          <div className="p-3 border-t border-sky-200 bg-white flex">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Mesajını yaz..."
              className="flex-1 px-3 py-2 rounded-lg border border-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
            <button
              onClick={handleSend}
              className="ml-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-sky-400 transition"
            >
              Gönder
            </button>
          </div>
        </div>
      )}

      {/* Baloncuk Butonu */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-lg hover:scale-110 hover:shadow-sky-400/50 transition-all"
        >
          <MessageCircle size={26} />
        </button>
      )}
    </div>
  );
};

export default ChatBot;
