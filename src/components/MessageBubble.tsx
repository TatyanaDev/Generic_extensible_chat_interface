import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useState } from "react";
import type { Message } from "../types";

type Props = {
  message: Message;
  onActionClick: (action: string) => void;
};

export default function MessageBubble({ message, onActionClick }: Props) {
  const [actionSelected, setActionSelected] = useState(false);
  const isUser = message.role === "user";
  const { response } = message;

  const handleActionClick = (action: string) => {
    setActionSelected(true);
    onActionClick(action);
  };

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div>
        {response.statusResponse && (
          <div className="flex items-center justify-between p-1 min-w-[437px] mb-4">
            <div className="flex items-center gap-[10px]">
              <div className="w-[18px] h-[18px] rounded-full bg-[#34C759] flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.99902 3L4.49902 8.5L1.99902 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-[15px] leading-[24px] text-[#5D5D5D] font-medium">{response.statusResponse}</span>
            </div>

            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.5 15L12.5 10L7.5 5" stroke="#5D5D5D" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        )}

        {response.type === "text" && (
          <div className={`text-[15px] text-[#383333] break-words mb-3.5 ${isUser ? "bg-[#F1F1F1] rounded-md p-3 max-w-[264px]" : "max-w-[437px]"}`}>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                table: ({ children }) => <table className="table-auto border-collapse w-full text-[15px] text-black">{children}</table>,
                thead: ({ children }) => <thead className="text-left">{children}</thead>,
                th: ({ children }) => <th className="px-2.5 py-2 font-semibold whitespace-nowrap">{children}</th>,
                td: ({ children }) => <td className="px-2.5 py-2 whitespace-nowrap">{children}</td>,
                ul: ({ children }) => <ul className="list-disc pl-5">{children}</ul>,
              }}
            >
              {response.content}
            </ReactMarkdown>
          </div>
        )}

        {response.type === "action" && (
          <>
            <div className="text-[15px] text-[#383333] leading-6 mb-3.5">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                }}
              >
                {response.content}
              </ReactMarkdown>
            </div>

            {response.actions && !actionSelected && (
              <div className="flex gap-2 mb-3.5">
                {response.actions.map((action) => (
                  <button key={action} onClick={() => handleActionClick(action.replace(/\*\*/g, ""))} className="font-medium text-base border border-[#4D4D4D] rounded-2xl text-[#4D4D4D] px-[13px] py-[9px] cursor-pointer leading-[19px]">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        p: "span",
                        strong: ({ children }) => <strong>{children}</strong>,
                      }}
                    >
                      {action}
                    </ReactMarkdown>
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
