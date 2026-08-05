import { createSlice } from "@reduxjs/toolkit";
import { NOTIFICATIONS } from "@config/resourceMap";

const initialState = {
  isOpen: false,
  notifications: NOTIFICATIONS,
  unreadCount: NOTIFICATIONS.length,
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    toggleNotifications: (state) => {
      state.isOpen = !state.isOpen;
    },
    closeNotifications: (state) => {
      state.isOpen = false;
    },
  },
});

export const { toggleNotifications, closeNotifications } =
  notificationSlice.actions;

export const selectIsNotificationOpen = (state) => state.notification.isOpen;
export const selectNotifications = (state) => state.notification.notifications;
export const selectUnreadCount = (state) => state.notification.unreadCount;

export default notificationSlice.reducer;
