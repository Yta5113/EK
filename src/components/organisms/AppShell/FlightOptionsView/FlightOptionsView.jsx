import { useSelector } from "react-redux";
import "./FlightOptionsView.scss";
import {
  MOCK_FLIGHT_OPTIONS,
  FLIGHT_OPTIONS_TEXT,
} from "@config/resourceMap";
import { isFlightAvailable, formatSeatSummary } from "@utils/flight";
import {
  selectFlightOptions,
  selectTripLoading,
  selectTripError,
} from "@store/slices/tripSlice";
import AppButton from "@atoms/AppButton";

const FlightOptionsView = ({ searchDetails, onChangeSearch, onSelectFlight }) => {
  const details = searchDetails || {
    departure: "DXB",
    destination: "JFK",
    departingDate: "2026-06-26",
    ticketCategory: "CAT C",
    cabinClass: "Economy",
  };

  const flightOptions = useSelector(selectFlightOptions);
  const isLoading = useSelector(selectTripLoading);
  const error = useSelector(selectTripError);

  const flights =
    flightOptions && flightOptions.length > 0
      ? flightOptions
      : MOCK_FLIGHT_OPTIONS;

  return (
    <section className="flight-options-view">
      <div className="flight-options-view__topbar">
        <AppButton
          variant="secondary"
          className="flight-options-view__back"
          onClick={onChangeSearch}
        >
          ← {FLIGHT_OPTIONS_TEXT.changeSearchLabel}
        </AppButton>

        <span className="flight-options-view__pill">
          {details.ticketCategory}
        </span>
      </div>

      <div className="flight-options-view__header">
        <div>
          <p className="flight-options-view__eyebrow">
            {FLIGHT_OPTIONS_TEXT.eyebrow}
          </p>
          <h1 className="flight-options-view__title">
            {FLIGHT_OPTIONS_TEXT.title}
          </h1>
          <p className="flight-options-view__route">
            {details.departure} to {details.destination} · {details.cabinClass}
          </p>
        </div>

        <AppButton variant="secondary" className="flight-options-view__filter">
          Filter
        </AppButton>
      </div>

      {error && (
        <p className="flight-options-view__route">
          Showing sample flights — live availability is unavailable right now.
        </p>
      )}

      {isLoading ? (
        <p className="flight-options-view__route">Loading flight options...</p>
      ) : (
        <div className="flight-options-view__list">
          {flights.map((flight) => {
            const hasSeats = isFlightAvailable(flight);

            return (
              <article
                key={flight.flightNumber}
                className={
                  hasSeats
                    ? "flight-options-view__card"
                    : "flight-options-view__card flight-options-view__card--disabled"
                }
              >
                <div className="flight-options-view__main">
                  <div className="flight-options-view__time-block">
                    <span>Depart</span>
                    <strong>{flight.departTime}</strong>
                    <p>{details.departure}</p>
                  </div>

                  <div className="flight-options-view__duration">
                    <span>{flight.duration}</span>
                    <div className="flight-options-view__line" />
                    <p>Non-stop</p>
                  </div>

                  <div className="flight-options-view__time-block flight-options-view__time-block--right">
                    <span>Arrive</span>
                    <strong>{flight.arriveTime}</strong>
                    <p>{details.destination}</p>
                  </div>
                </div>

                <div className="flight-options-view__details">
                  <div className="flight-options-view__aircraft">
                    <span className="flight-options-view__emirates-mark" />
                    <div>
                      <strong>{flight.aircraft}</strong>
                      <p>{flight.flightNumber}</p>
                    </div>
                  </div>

                  <div className="flight-options-view__availability">
                    <div className="flight-options-view__availability-labels">
                      <strong>Cabin Class</strong>
                      <span>Capacity</span>
                      <span>Seats Available</span>
                    </div>

                    <div className="flight-options-view__seat-grid">
                      {["F", "J", "Y"].map((cabin) => (
                        <div key={cabin} className="flight-options-view__seat-column">
                          <strong>{cabin}</strong>
                          <span>{flight.capacity[cabin]}</span>
                          <span>{flight.seats[cabin]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flight-options-view__footer">
                  <div>
                    <p className="flight-options-view__seat-summary">
                      {formatSeatSummary(flight)}
                    </p>
                    <span>{details.ticketCategory} · {details.cabinClass}</span>
                  </div>

                  <AppButton
                    variant={hasSeats ? "primary" : "secondary"}
                    className="flight-options-view__select"
                    disabled={!hasSeats}
                    onClick={() => onSelectFlight(flight)}
                  >
                    {hasSeats ? "Select Flight" : "No Seats Available"}
                  </AppButton>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default FlightOptionsView;
