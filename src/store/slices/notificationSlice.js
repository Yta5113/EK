import { createSlice } from "@reduxjs/toolkit";
import { NOTIFICATIONS } from "../../data/resourceMap";

const initialState = {
  isOpen: false,
  notifications: NOTIFICATIONS,
  unreadCount: NOTIFICATIONS.length,
  isLoading: false,
  error: null,
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    toggleNotifications: (state) => {
      state.isOpen = !state.isOpen;
    },
    openNotifications: (state) => {
      state.isOpen = true;
    },
    closeNotifications: (state) => {
      state.isOpen = false;
    },
    setNotifications: (state, action) => {
      state.notifications = action.payload;
      state.unreadCount = action.payload.length;
    },
    markAllNotificationsRead: (state) => {
      state.unreadCount = 0;
    },
    setNotificationLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setNotificationError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  toggleNotifications,
  openNotifications,
  closeNotifications,
  setNotifications,
  markAllNotificationsRead,
  setNotificationLoading,
  setNotificationError,
} = notificationSlice.actions;

export const selectIsNotificationOpen = (state) => state.notification.isOpen;
export const selectNotifications = (state) => state.notification.notifications;
export const selectUnreadCount = (state) => state.notification.unreadCount;
export const selectNotificationLoading = (state) => state.notification.isLoading;
export const selectNotificationError = (state) => state.notification.error;

export default notificationSlice.reducer;
