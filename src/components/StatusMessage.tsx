type StatusProps = {
  content: string;
};

export default function StatusMessage({ content }: StatusProps) {
  return (
    <div className="flex items-center justify-between w-[437px] bg-[#F1F1F1] rounded-md px-4 py-3">
      <div className="flex items-center gap-2">
        <div className="w-[12px] h-[12px] rounded-full bg-[#34C759] flex items-center justify-center">
          <svg width="8" height="8" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.99902 3L4.49902 8.5L1.99902 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <span className="text-[15px] leading-[24px] text-[#383333] break-words">{content}</span>
      </div>

      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.5 15L12.5 10L7.5 5" stroke="#5D5D5D" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
