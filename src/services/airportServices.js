// src/services/trekBotService.js

import { apiClient } from "./apiClient";

export const sendTrekBotMessage = async ({ message, history }) => {
  return apiClient("/chat", {
    method: "POST",
    body: JSON.stringify({
      message,
      history,
    }),
  });
};
