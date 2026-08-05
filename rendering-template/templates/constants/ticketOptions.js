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
    placeholder: "Departure airport",
    source: "emiratesRoutes",
  },
  {
    name: "destination",
    label: "Destination",
    type: "text",
    placeholder: "Arrival airport",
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