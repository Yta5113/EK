export const createMessage = ({ sender, text }) => ({
  id: crypto.randomUUID(),
  sender,
  text,
});
