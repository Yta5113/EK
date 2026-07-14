import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./ManageBookingView.scss";
import { MANAGE_BOOKING_TEXT } from "../../../../data/resourceMap";
import { setActiveView } from "../../../../store/slices/appSlice";
import { clearTripSearch } from "../../../../store/slices/tripSlice";
import {
  selectBookings,
  selectConfirmedBooking,
  clearConfirmedBooking,
  removeBooking,
} from "../../../../store/slices/bookingSlice";
import { cancelBooking } from "../../../../services/bookingService";
import AppCard from "../../../ui/AppCard";
import AppButton from "../../../ui/AppButton";
import StatusBadge from "../../../ui/StatusBadge";
import SectionHeader from "../../../ui/SectionHeader";
import EmptyState from "../../../ui/EmptyState";

const formatConfirmedAt = (confirmedAt) => {
  if (!confirmedAt) {
    return null;
  }

  const date = new Date(confirmedAt);
  return Number.isNaN(date.getTime()) ? confirmedAt : date.toLocaleString();
};

const formatTravelDate = (dateString) => {
  if (!dateString) {
    return null;
  }

  const [year, month, day] = dateString.split("-").map(Number);

  if (!year || !month || !day) {
    return dateString;
  }

  const date = new Date(year, month - 1, day);

  return date.toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const ManageBookingView = () => {
  const dispatch = useDispatch();
  const bookings = useSelector(selectBookings);
  const confirmedBooking = useSelector(selectConfirmedBooking);

  const [cancellingId, setCancellingId] = useState(null);
  const [cancelErrors, setCancelErrors] = useState({});
  const [bookingToCancel, setBookingToCancel] = useState(null);

  const handleSearchFlights = () => {
    dispatch(setActiveView("plan"));
  };

  const handleModifyBooking = () => {
    dispatch(setActiveView("plan"));
  };

  const handleRequestCancel = (bookingId) => {
    setBookingToCancel(bookingId);
  };

  const handleDismissCancel = () => {
    setBookingToCancel(null);
  };

  const handleConfirmCancel = async () => {
    const bookingId = bookingToCancel;

    if (!bookingId) {
      return;
    }

    setCancellingId(bookingId);
    setCancelErrors((previous) => ({ ...previous, [bookingId]: null }));

    try {
      await cancelBooking(bookingId);
      dispatch(removeBooking(bookingId));

      if (confirmedBooking?.id === bookingId) {
        dispatch(clearConfirmedBooking());
        dispatch(clearTripSearch());
      }

      setBookingToCancel(null);
    } catch (error) {
      setCancelErrors((previous) => ({
        ...previous,
        [bookingId]: error.message,
      }));
    } finally {
      setCancellingId(null);
    }
  };

  if (bookings.length === 0) {
    return (
      <section className="manage-booking-view">
        <EmptyState
          eyebrow={MANAGE_BOOKING_TEXT.eyebrow}
          title={MANAGE_BOOKING_TEXT.emptyTitle}
          description={MANAGE_BOOKING_TEXT.emptyDescription}
          actionLabel={MANAGE_BOOKING_TEXT.searchFlightsLabel}
          onAction={handleSearchFlights}
        />
      </section>
    );
  }

  const orderedBookings = [...bookings].reverse();

  return (
    <section className="manage-booking-view">
      <SectionHeader
        eyebrow={MANAGE_BOOKING_TEXT.eyebrow}
        title={MANAGE_BOOKING_TEXT.title}
        description={MANAGE_BOOKING_TEXT.description}
      />

      <div className="manage-booking-view__list">
        {orderedBookings.map((booking) => {
          const { id, searchDetails, selectedFlight, checkoutDetails, confirmedAt } =
            booking;

          const confirmedAtLabel = formatConfirmedAt(confirmedAt);
          const travelDateLabel = formatTravelDate(searchDetails?.departingDate);
          const isCancelling = cancellingId === id;

          return (
            <AppCard className="manage-booking-view__card" key={id}>
              <div className="manage-booking-view__header">
                <div className="manage-booking-view__heading">
                  <span className="manage-booking-view__label">
                    Booking ID
                  </span>
                  <strong className="manage-booking-view__booking-id">
                    {id}
                  </strong>
                  {checkoutDetails?.fullName && (
                    <p className="manage-booking-view__passenger-name">
                      {checkoutDetails.fullName}
                    </p>
                  )}
                </div>

                <StatusBadge status="confirmed" />
              </div>

              {travelDateLabel && (
                <p className="manage-booking-view__travel-date">
                  {travelDateLabel}
                </p>
              )}

              <div className="manage-booking-view__route">
                <div className="manage-booking-view__time-block">
                  <span>Depart</span>
                  <strong>{selectedFlight?.departTime}</strong>
                  <p>{searchDetails?.departure}</p>
                </div>

                <div className="manage-booking-view__duration">
                  <div className="manage-booking-view__line" />
                </div>

                <div className="manage-booking-view__time-block manage-booking-view__time-block--right">
                  <span>Arrive</span>
                  <strong>{selectedFlight?.arriveTime}</strong>
                  <p>{searchDetails?.destination}</p>
                </div>
              </div>

              <div className="manage-booking-view__meta">
                <div className="manage-booking-view__flight-tag">
                  <span className="manage-booking-view__emirates-mark" />
                  <div>
                    <strong>{selectedFlight?.flightNumber}</strong>
                    <p>{selectedFlight?.aircraft}</p>
                  </div>
                </div>

                <div className="manage-booking-view__badges">
                  {searchDetails?.cabinClass && (
                    <span className="manage-booking-view__badge">
                      {searchDetails.cabinClass}
                    </span>
                  )}

                  {searchDetails?.ticketCategory && (
                    <span className="manage-booking-view__badge">
                      {searchDetails.ticketCategory}
                    </span>
                  )}
                </div>
              </div>

              {confirmedAtLabel && (
                <p className="manage-booking-view__confirmed-at">
                  Confirmed {confirmedAtLabel}
                </p>
              )}

              <div className="manage-booking-view__actions">
                <AppButton
                  variant="secondary"
                  className="manage-booking-view__action-button"
                  onClick={handleModifyBooking}
                >
                  {MANAGE_BOOKING_TEXT.modifyLabel}
                </AppButton>

                <AppButton
                  variant="danger"
                  className="manage-booking-view__action-button"
                  onClick={() => handleRequestCancel(id)}
                  disabled={isCancelling}
                >
                  {isCancelling
                    ? MANAGE_BOOKING_TEXT.cancellingLabel
                    : MANAGE_BOOKING_TEXT.cancelLabel}
                </AppButton>
              </div>
            </AppCard>
          );
        })}
      </div>

      {bookingToCancel && (
        <div
          className="manage-booking-view__modal-overlay"
          onClick={handleDismissCancel}
        >
          <AppCard
            className="manage-booking-view__modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-booking-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2
              id="cancel-booking-modal-title"
              className="manage-booking-view__modal-title"
            >
              {MANAGE_BOOKING_TEXT.cancelModalTitle}
            </h2>

            <p className="manage-booking-view__modal-message">
              {MANAGE_BOOKING_TEXT.cancelModalQuestion} {bookingToCancel}?{" "}
              {MANAGE_BOOKING_TEXT.cancelModalWarning}
            </p>

            {cancelErrors[bookingToCancel] && (
              <p className="manage-booking-view__error">
                {MANAGE_BOOKING_TEXT.cancelErrorPrefix}{" "}
                {cancelErrors[bookingToCancel]}
              </p>
            )}

            <div className="manage-booking-view__actions">
              <AppButton
                variant="secondary"
                className="manage-booking-view__action-button"
                onClick={handleDismissCancel}
                disabled={cancellingId === bookingToCancel}
              >
                {MANAGE_BOOKING_TEXT.keepBookingLabel}
              </AppButton>

              <AppButton
                variant="danger"
                className="manage-booking-view__action-button"
                onClick={handleConfirmCancel}
                disabled={cancellingId === bookingToCancel}
              >
                {cancellingId === bookingToCancel
                  ? MANAGE_BOOKING_TEXT.cancellingLabel
                  : MANAGE_BOOKING_TEXT.confirmCancelLabel}
              </AppButton>
            </div>
          </AppCard>
        </div>
      )}
    </section>
  );
};

export default ManageBookingView;
