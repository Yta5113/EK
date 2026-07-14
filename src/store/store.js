import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./slices/appSlice";
import tripReducer from "./slices/tripSlice";
import trekBotReducer from "./slices/trekBotSlice";
import notificationReducer from "./slices/notificationSlice";
import bookingReducer from "./slices/bookingSlice";

export const store = configureStore({
  reducer: {
    app: appReducer,
    trip: tripReducer,
    trekBot: trekBotReducer,
    notification: notificationReducer,
    booking: bookingReducer,
  },
});