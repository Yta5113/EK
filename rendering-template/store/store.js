import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./slices/appSlice";
import tripReducer from "./slices/tripSlice";
import notificationReducer from "./slices/notificationSlice";
import bookingReducer from "./slices/bookingSlice";

export const store = configureStore({
  reducer: {
    app: appReducer,
    trip: tripReducer,
    notification: notificationReducer,
    booking: bookingReducer,
  },
});