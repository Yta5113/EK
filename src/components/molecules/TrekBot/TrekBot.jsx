import { useEffect, useRef, useState } from "react";
import {
  ERROR_MESSAGES,
  SUGGESTED_QUESTIONS,
  TREKBOT_TEXT,
} from "../../../data/resourceMap";
import "./TrekBot.scss";

const TrekBot = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: crypto.randomUUID(),
      sender: "assistant",
      text: TREKBOT_TEXT.initialMessage,
    },
  ]);

  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const chatBodyRef = useRef(null);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleSendMessage = async (suggestedQuestion) => {
    const messageToSend = suggestedQuestion || inputValue;

    if (messageToSend.trim() === "") {
      return;
    }

    const userMessage = {
      id: crypto.randomUUID(),
      sender: "user",
      text: messageToSend,
    };

    setMessages((previousMessages) => [...previousMessages, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: messageToSend,
          history: messages,
        }),
      });

      const data = await response.json();

      const assistantMessage = {
        id: crypto.randomUUID(),
        sender: "assistant",
        text: data.reply || ERROR_MESSAGES.notFound,
      };

      setMessages((previousMessages) => [
        ...previousMessages,
        assistantMessage,
      ]);
    } catch {
      const errorMessage = {
        id: crypto.randomUUID(),
        sender: "assistant",
        text: ERROR_MESSAGES.backendConnection,
      };

      setMessages((previousMessages) => [...previousMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !isLoading) {
      handleSendMessage();
    }
  };

  return (
    <div className="trek-bot-popup">
      {!isOpen && (
        <button
          className="trek-bot-popup__launcher"
          onClick={() => setIsOpen(true)}
          type="button"
        >
          <span className="trek-bot-popup__launcher-icon">✦</span>
          <span>{TREKBOT_TEXT.launcherLabel}</span>
        </button>
      )}

      {isOpen && (
        <section className="trek-bot-popup__panel">
          <header className="trek-bot-popup__header">
            <div>
              <p className="trek-bot-popup__eyebrow">
                {TREKBOT_TEXT.eyebrow}
              </p>
              <h2 className="trek-bot-popup__title">
                {TREKBOT_TEXT.title}
              </h2>
            </div>

            <button
              className="trek-bot-popup__close"
              onClick={() => setIsOpen(false)}
              type="button"
              aria-label={TREKBOT_TEXT.closeLabel}
            >
              ×
            </button>
          </header>

          <div className="trek-bot-popup__body" ref={chatBodyRef}>
            {messages.map(({ id, sender, text }) => (
              <div
                key={id}
                className={`trek-bot-popup__message trek-bot-popup__message--${sender}`}
              >
                <p>{text}</p>
              </div>
            ))}

            {isLoading && (
              <div className="trek-bot-popup__message trek-bot-popup__message--assistant">
                <p>{TREKBOT_TEXT.loadingMessage}</p>
              </div>
            )}
          </div>

          <div className="trek-bot-popup__suggestions">
            {SUGGESTED_QUESTIONS.map((question) => (
              <button
                key={question}
                className="trek-bot-popup__suggestion"
                onClick={() => handleSendMessage(question)}
                disabled={isLoading}
                type="button"
              >
                {question}
              </button>
            ))}
          </div>

          <footer className="trek-bot-popup__footer">
            <input
              className="trek-bot-popup__input"
              type="text"
              placeholder={TREKBOT_TEXT.inputPlaceholder}
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
            />

            <button
              className="trek-bot-popup__send"
              onClick={() => handleSendMessage()}
              disabled={isLoading}
              type="button"
            >
              {isLoading ? TREKBOT_TEXT.sendingLabel : TREKBOT_TEXT.sendLabel}
            </button>
          </footer>
        </section>
      )}
    </div>
  );
};

export default TrekBot;