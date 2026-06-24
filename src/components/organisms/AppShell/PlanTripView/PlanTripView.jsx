import { useState } from "react";
import "./PlanTripView.scss";

const PlanTripView = ({ onSearchFlights }) => {
  const [formData, setFormData] = useState({
    tripType: "Return",
    ticketType: "Concessional Ticket",
    ticketCategory: "CAT C",
    departure: "DXB",
    destination: "JFK",
    departingDate: "2026-06-26",
    returningDate: "2026-06-28",
    cabinClass: "Economy",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleTripTypeChange = (tripType) => {
    setFormData((previousData) => ({
      ...previousData,
      tripType,
    }));
  };

  const handleSwapLocations = () => {
    setFormData((previousData) => ({
      ...previousData,
      departure: previousData.destination,
      destination: previousData.departure,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearchFlights(formData);
  };

  return (
    <section className="plan-trip-view">
      <div className="plan-trip-view__intro">
        <div>
          <p className="plan-trip-view__eyebrow">TREKS BOOKING</p>
          <h1 className="plan-trip-view__title">Plan your trip</h1>
        </div>

        <p className="plan-trip-view__description">
          Search staff travel flights, compare availability, and use TrekBot for
          ticket policy help while booking.
        </p>
      </div>

      <form className="plan-trip-view__card" onSubmit={handleSubmit}>
        <div className="plan-trip-view__tabs">
          {["Return", "One Way", "Multicity"].map((type) => (
            <button
              key={type}
              type="button"
              className={
                formData.tripType === type
                  ? "plan-trip-view__tab plan-trip-view__tab--active"
                  : "plan-trip-view__tab"
              }
              onClick={() => handleTripTypeChange(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="plan-trip-view__grid">
          <label className="plan-trip-view__field">
            <span>Ticket Type</span>
            <select
              name="ticketType"
              value={formData.ticketType}
              onChange={handleChange}
            >
              <option>Concessional Ticket</option>
              <option>Contractual Ticket</option>
              <option>Duty Travel Ticket</option>
              <option>Compassionate Ticket</option>
            </select>
          </label>

          <label className="plan-trip-view__field">
            <span>Ticket Category</span>
            <select
              name="ticketCategory"
              value={formData.ticketCategory}
              onChange={handleChange}
            >
              <option>CAT A</option>
              <option>CAT C</option>
              <option>CAT C WE</option>
              <option>Friends Ticket</option>
              <option>SRC</option>
              <option>ALT</option>
            </select>
          </label>

          <div className="plan-trip-view__route-fields">
            <label className="plan-trip-view__field">
              <span>Departure</span>
              <input
                name="departure"
                value={formData.departure}
                onChange={handleChange}
                placeholder="DXB"
              />
            </label>

            <button
              type="button"
              className="plan-trip-view__swap"
              onClick={handleSwapLocations}
              aria-label="Swap departure and destination"
            >
              ⇅
            </button>

            <label className="plan-trip-view__field">
              <span>Destination</span>
              <input
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                placeholder="JFK"
              />
            </label>
          </div>

          <label className="plan-trip-view__field">
            <span>Departing</span>
            <input
              type="date"
              name="departingDate"
              value={formData.departingDate}
              onChange={handleChange}
            />
          </label>

          {formData.tripType === "Return" && (
            <label className="plan-trip-view__field">
              <span>Returning</span>
              <input
                type="date"
                name="returningDate"
                value={formData.returningDate}
                onChange={handleChange}
              />
            </label>
          )}

          {formData.tripType === "One Way" && (
            <div className="plan-trip-view__empty-field" />
          )}

          {formData.tripType === "Multicity" && (
            <div className="plan-trip-view__notice">
              Multicity support is planned for a later version of this POC.
            </div>
          )}

          <label className="plan-trip-view__field plan-trip-view__field--full">
            <span>Cabin Class</span>
            <select
              name="cabinClass"
              value={formData.cabinClass}
              onChange={handleChange}
            >
              <option>Economy</option>
              <option>Business</option>
              <option>First</option>
            </select>
          </label>
        </div>

        <div className="plan-trip-view__helper-row">
          <span>{formData.ticketCategory}</span>
          <span>{formData.ticketType}</span>
          <span>{formData.cabinClass}</span>
        </div>

        <button className="plan-trip-view__submit" type="submit">
          Search Flights
        </button>
      </form>
    </section>
  );
};

export default PlanTripView;