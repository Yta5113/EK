export const ERROR_MESSAGES = {
  notFound: "I could not find this information in the available TREKS data.",
  backendConnection: "Sorry, I could not connect to the backend.",
};

export const TREKBOT_TEXT = {
  initialMessage:
    "Hello, I am TrekBot. Ask me about existing TREKS trip, flight, or staff travel information.",
  launcherLabel: "Ask TrekBot",
  eyebrow: "TREKS ASSISTANT",
  title: "TrekBot",
  closeLabel: "Close TrekBot",
  loadingMessage: "TrekBot is searching TREKS data...",
  inputPlaceholder: "Ask about flights or staff travel...",
  sendLabel: "Send",
  sendingLabel: "...",
};

export const SUGGESTED_QUESTIONS = [
  "What is CAT A?",
  "What is CAT C?",
  "What is the validity of CAT C?",
  "How many friends tickets do I get?",
  "What is code 32J21?",
  "Tell me about flight EK203",
];

export const TRIP_TYPES = ["Return", "One Way", "Multicity"];

export const TICKET_TYPES = [
  "Concessional Ticket",
  "Contractual Ticket",
  "Duty Travel Ticket",
  "Compassionate Ticket",
];

export const TICKET_CATEGORIES = [
  "CAT A",
  "CAT C",
  "CAT C WE",
  "Friends Ticket",
  "SRC",
  "ALT",
];

export const CABIN_CLASSES = ["Economy", "Business", "First"];

export const PLAN_TRIP_TEXT = {
  eyebrow: "TREKS BOOKING",
  title: "Plan your trip",
  description:
    "Search staff travel flights, compare availability, and use TrekBot for ticket policy help while booking.",
  submitLabel: "Search Flights",
  multicityMessage: "Multicity support is planned for a later version of this POC.",
};

export const PLAN_TRIP_FIELDS = [
  {
    name: "cabinClass",
    label: "Cabin Class",
    type: "select",
    options: CABIN_CLASSES,
    fullWidth: true,
  },
  {
    name: "ticketType",
    label: "Ticket Type",
    type: "select",
    options: TICKET_TYPES,
  },
  {
    name: "ticketCategory",
    label: "Ticket Category",
    type: "select",
    options: TICKET_CATEGORIES,
  },
  {
    name: "departure",
    label: "Departure",
    type: "text",
    placeholder: "DXB",
    source: "emiratesRoutes",
  },
  {
    name: "destination",
    label: "Destination",
    type: "text",
    placeholder: "JFK",
    source: "emiratesRoutes",
    dependsOn: "departure",
  },
  {
    name: "departingDate",
    label: "Departing",
    type: "date",
  },
  {
    name: "returningDate",
    label: "Returning",
    type: "date",
    showOnlyForTripType: "Return",
  },
];