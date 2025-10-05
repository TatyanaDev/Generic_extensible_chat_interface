export type AIResponse = {
  type: "text" | "action";
  content: string;
  actions?: string[];
  statusResponse?: string;
};

export type Message = {
  id: string;
  role: "user" | "ai";
  response: AIResponse;
};
