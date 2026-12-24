import { useState } from "react";

type Props = {
  onSend: (content: string) => void;
};

export default function MessageInput({ onSend }: Props) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) {
      return;
    }
    onSend(input.trim());
    setInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="relative w-full h-[115px] border border-[#E1DEDE] rounded-2xl p-4 flex items-center">
      <textarea value={input} onChange={({ target }) => setInput(target.value)} onKeyDown={handleKeyPress} placeholder="Describe a task to get started…" className="flex-1 resize-none h-full text-sm outline-none" />

      <button onClick={handleSend} className="absolute bottom-4 right-4 w-8 h-8 bg-[#0088FF] rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-300 ease-in-out cursor-pointer">
        <svg className="-translate-x-px translate-y-px" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_4_2452)">
            <path d="M16.5335 1.46729L8.4668 9.53395" stroke="white" strokeWidth="1.46667" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16.5334 1.46729L11.4 16.134L8.4667 9.53395L1.8667 6.60062L16.5334 1.46729Z" stroke="white" strokeWidth="1.46667" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <defs>
            <clipPath id="clip0_4_2452">
              <rect width="17.6" height="17.6" fill="white" transform="translate(0.399902)" />
            </clipPath>
          </defs>
        </svg>
      </button>
    </div>
  );
}
