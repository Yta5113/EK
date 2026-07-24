import { useEffect, useRef, useState } from "react";
import {
  ERROR_MESSAGES,
  SUGGESTED_QUESTIONS,
  TREKBOT_TEXT,
} from "@config/resourceMap";
import "./TrekBot.scss";
import { sendTrekBotMessage } from "@services/trekBotService";
import { createMessage } from "@utils/trekbot";

const TYPING_INTERVAL_MS = 15;

const TrekBot = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
  createMessage({
    sender: "assistant",
    text: TREKBOT_TEXT.initialMessage,
  }),
]);

  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const chatBodyRef = useRef(null);
  const typingIntervalRef = useRef(null);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    return () => {
      if (typingIntervalRef.current) {
        clearInterval(typingIntervalRef.current);
      }
    };
  }, []);

  const typeAssistantMessage = (fullText) => {
    const assistantMessage = createMessage({ sender: "assistant", text: "" });

    setMessages((previousMessages) => [...previousMessages, assistantMessage]);
    setIsTyping(true);

    let currentIndex = 0;

    typingIntervalRef.current = setInterval(() => {
      currentIndex += 1;

      setMessages((previousMessages) =>
        previousMessages.map((message) =>
          message.id === assistantMessage.id
            ? { ...message, text: fullText.slice(0, currentIndex) }
            : message
        )
      );

      if (currentIndex >= fullText.length) {
        clearInterval(typingIntervalRef.current);
        typingIntervalRef.current = null;
        setIsTyping(false);
      }
    }, TYPING_INTERVAL_MS);
  };

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleSendMessage = async (suggestedQuestion) => {
  const messageToSend = suggestedQuestion || inputValue;

  if (messageToSend.trim() === "" || isLoading || isTyping) {
    return;
  }

  const userMessage = createMessage({
  sender: "user",
  text: messageToSend,
});

  setMessages((previousMessages) => [...previousMessages, userMessage]);
  setInputValue("");
  setIsLoading(true);

  try {
    const data = await sendTrekBotMessage({
      message: messageToSend,
      history: [...messages, userMessage],
    });

    setIsLoading(false);
    typeAssistantMessage(data.reply || ERROR_MESSAGES.notFound);
  } catch {
    setIsLoading(false);

    const errorMessage = createMessage({
      sender: "assistant",
      text: ERROR_MESSAGES.backendConnection,
    });

    setMessages((previousMessages) => [...previousMessages, errorMessage]);
  }
  };

  const isBusy = isLoading || isTyping;

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !isBusy) {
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
                disabled={isBusy}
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
              disabled={isBusy}
            />

            <button
              className="trek-bot-popup__send"
              onClick={() => handleSendMessage()}
              disabled={isBusy}
              type="button"
            >
              {isBusy ? TREKBOT_TEXT.sendingLabel : TREKBOT_TEXT.sendLabel}
            </button>
          </footer>
        </section>
      )}
    </div>
  );
};

export default TrekBot;