import { useState, useEffect, useRef } from "react";
import { v4 as uuid } from "uuid";
import { getDialogTitle, getMockResponse } from "../mockResponses";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";
import type { Message } from "../types";

export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [title, setTitle] = useState("New Dialog");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const sendMessage = (content: string) => {
    if (messages.length === 0) {
      const dialogTitle = getDialogTitle(content);
      setTitle(dialogTitle);
    }

    const userMsg: Message = {
      id: uuid(),
      role: "user",
      response: { type: "text", content },
    };

    const aiMsg: Message = {
      id: uuid(),
      role: "ai",
      response: getMockResponse(content),
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="min-w-[1146px] my-[23px] px-5 pt-[29px] pb-[18px] min-h-[calc(100vh-46px)] flex flex-col justify-between">
      <div className="max-h-[calc(100vh-210px)] overflow-x-hidden overflow-y-auto">
        <div className="text-[18px] text-[#191919] font-semibold leading-[1] mb-[45px]">{title}</div>

        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} onActionClick={sendMessage} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <MessageInput onSend={sendMessage} />
    </div>
  );
}
