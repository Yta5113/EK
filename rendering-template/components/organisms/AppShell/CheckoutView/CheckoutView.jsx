import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./CheckoutView.scss";
import { CHECKOUT_TEXT } from "@config/resourceMap";
import { setActiveView } from "@store/slices/appSlice";
import {
  selectSearchDetails,
  selectSelectedFlightLegs,
} from "@store/slices/tripSlice";
import {
  setCheckoutDetails,
  setConfirmedBooking,
  addBooking,
} from "@store/slices/bookingSlice";
import { createBooking } from "@services/bookingService";
import AppButton from "@atoms/AppButton";

const INITIAL_FORM_DATA = {
  fullName: "",
  employeeId: "",
  email: "",
  phoneNumber: "",
  passportNumber: "",
  notes: "",
};

const CheckoutView = () => {
  const dispatch = useDispatch();
  const searchDetails = useSelector(selectSearchDetails);
  const selectedFlightLegs = useSelector(selectSelectedFlightLegs);

  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleBackToFlights = () => {
    dispatch(setActiveView("options"));
  };

  const handleBackToSearch = () => {
    dispatch(setActiveView("plan"));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    dispatch(setCheckoutDetails(formData));
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await createBooking({
        searchDetails,
        flightLegs: selectedFlightLegs,
        checkoutDetails: formData,
      });

      dispatch(addBooking(response));
      dispatch(setConfirmedBooking(response));
      dispatch(setActiveView("manageBooking"));
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!selectedFlightLegs || selectedFlightLegs.length === 0) {
    return (
      <section className="checkout-view">
        <div className="checkout-view__empty">
          <p className="checkout-view__eyebrow">{CHECKOUT_TEXT.eyebrow}</p>
          <h1 className="checkout-view__empty-title">
            {CHECKOUT_TEXT.emptyTitle}
          </h1>
          <p className="checkout-view__description">
            {CHECKOUT_TEXT.emptyDescription}
          </p>

          <AppButton
            variant="primary"
            className="checkout-view__submit"
            onClick={handleBackToSearch}
          >
            {CHECKOUT_TEXT.backToSearchLabel}
          </AppButton>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-view">
      <div className="checkout-view__topbar">
        <AppButton
          variant="secondary"
          className="checkout-view__back"
          onClick={handleBackToFlights}
        >
          ← {CHECKOUT_TEXT.backToFlightsLabel}
        </AppButton>
      </div>

      <div className="checkout-view__intro">
        <p className="checkout-view__eyebrow">{CHECKOUT_TEXT.eyebrow}</p>
        <h1 className="checkout-view__title">{CHECKOUT_TEXT.title}</h1>
        <p className="checkout-view__description">
          {CHECKOUT_TEXT.description}
        </p>
      </div>

      {selectedFlightLegs.map((leg) => (
        <div className="checkout-view__summary" key={leg.legType}>
          <div className="checkout-view__summary-header">
            <span className="checkout-view__emirates-mark" />
            <div>
              <strong>
                {leg.legType === "return" ? "Return" : "Outbound"} ·{" "}
                {leg.flightNumber}
              </strong>
              <p>{leg.aircraft}</p>
            </div>
          </div>

          <div className="checkout-view__summary-grid">
            <div className="checkout-view__summary-item">
              <span>Departure</span>
              <strong>{leg.departure}</strong>
            </div>

            <div className="checkout-view__summary-item">
              <span>Destination</span>
              <strong>{leg.destination}</strong>
            </div>

            <div className="checkout-view__summary-item">
              <span>Depart Time</span>
              <strong>{leg.departTime}</strong>
            </div>

            <div className="checkout-view__summary-item">
              <span>Arrive Time</span>
              <strong>{leg.arriveTime}</strong>
            </div>

            <div className="checkout-view__summary-item">
              <span>Cabin Class</span>
              <strong>{searchDetails?.cabinClass}</strong>
            </div>

            <div className="checkout-view__summary-item">
              <span>Ticket Category</span>
              <strong>{searchDetails?.ticketCategory}</strong>
            </div>
          </div>
        </div>
      ))}

      <form className="checkout-view__card" onSubmit={handleSubmit}>
        <h2 className="checkout-view__form-title">
          {CHECKOUT_TEXT.formTitle}
        </h2>

        <div className="checkout-view__grid">
          <div className="checkout-view__field">
            <span>Full Name</span>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full legal name"
              required
            />
          </div>

          <div className="checkout-view__field">
            <span>Employee ID</span>
            <input
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              placeholder="EK00000"
              required
            />
          </div>

          <div className="checkout-view__field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@emirates.com"
              required
            />
          </div>

          <div className="checkout-view__field">
            <span>Phone Number</span>
            <input
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="+971 5X XXX XXXX"
              required
            />
          </div>

          <div className="checkout-view__field">
            <span>Passport Number</span>
            <input
              name="passportNumber"
              value={formData.passportNumber}
              onChange={handleChange}
              placeholder="Optional"
            />
          </div>

          <div className="checkout-view__field checkout-view__field--full">
            <span>Notes</span>
            <input
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Optional"
            />
          </div>
        </div>

        {submitError && (
          <p className="checkout-view__error">
            {CHECKOUT_TEXT.errorPrefix} {submitError}
          </p>
        )}

        <AppButton
          variant="primary"
          type="submit"
          className="checkout-view__submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? CHECKOUT_TEXT.submittingLabel
            : CHECKOUT_TEXT.submitLabel}
        </AppButton>
      </form>
    </section>
  );
};

export default CheckoutView;
