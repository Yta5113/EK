import { useEffect, useRef, useState } from "react";
import "./TrekBot.scss";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
const FALLBACK_REPLY = "I could not find this information in the available TREKS data.";

const INITIAL_MESSAGES = [
  {
    id: "welcome-message",
    sender: "assistant",
    text: "Hello, I am TrekBot. Ask me about existing TREKS trip, flight, or staff travel information.",
  },
];

const SUGGESTED_QUESTIONS = [
  "What is CAT A?",
  "What is CAT C?",
  "What is the validity of CAT C?",
  "How many friends tickets do I get?",
  "What is code 32J21?",
  "Tell me about flight EK203",
];

const createMessage = (sender, text) => ({
  id: crypto.randomUUID(),
  sender,
  text,
});

const TrekBot = () => {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async (messageText) => {
    const trimmedMessage = messageText.trim();

    if (!trimmedMessage || isLoading) {
      return;
    }

    const userMessage = createMessage("user", trimmedMessage);
    const nextHistory = [...messages, userMessage];

    setMessages(nextHistory);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmedMessage,
          history: nextHistory,
        }),
      });

      if (!response.ok) {
        throw new Error(`Backend request failed with status ${response.status}`);
      }

      const data = await response.json();
      const assistantReply = data.reply || FALLBACK_REPLY;

      setMessages((previousMessages) => [
        ...previousMessages,
        createMessage("assistant", assistantReply),
      ]);
    } catch (error) {
      setMessages((previousMessages) => [
        ...previousMessages,
        createMessage("assistant", "Sorry, I could not connect to the backend."),
      ]);
      console.error("Sorry, TREKSBOT backend is not connected.", error)
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  const handleSuggestionClick = (question) => {
    sendMessage(question);
  };

  const isSendDisabled = isLoading || inputValue.trim() === "";

  return (
    <main className="trek-bot">
      <section className="trek-bot__panel" aria-label="TREKS Bot chat panel">
        <header className="trek-bot__header">
          <div>
            <p className="trek-bot__eyebrow">TREKS</p>
            <h1 className="trek-bot__title">TREKS Bot</h1>
          </div>

          <span className="trek-bot__status">Read-only POC</span>
        </header>

        <div className="trek-bot__body" aria-live="polite">
          {messages.map(({ id, sender, text }) => (
            <div
              key={id}
              className={`trek-bot__message trek-bot__message--${sender}`}
            >
              <p>{text}</p>
            </div>
          ))}

          {isLoading && (
            <div
              className="trek-bot__message trek-bot__message--assistant"
              role="status"
            >
              <p>TrekBot is searching TREKS data...</p>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="trek-bot__suggestions" aria-label="Suggested questions">
          {SUGGESTED_QUESTIONS.map((question) => (
            <button
              key={question}
              className="trek-bot__suggestion"
              type="button"
              onClick={() => handleSuggestionClick(question)}
              disabled={isLoading}
            >
              {question}
            </button>
          ))}
        </div>

        <form className="trek-bot__footer" onSubmit={handleSubmit}>
          <input
            className="trek-bot__input"
            type="text"
            placeholder="Ask about a trip, flight, crew, or status..."
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            disabled={isLoading}
            aria-label="Message TrekBot"
          />

          <button className="trek-bot__button" type="submit" disabled={isSendDisabled}>
            {isLoading ? "Searching..." : "Send"}
          </button>
        </form>
      </section>
    </main>
  );
};

export default TrekBot;
