import "./FlightOptionsView.scss";

const FlightOptionsView = ({ searchDetails, onChangeSearch }) => {
  const details = searchDetails || {
    departure: "DXB",
    destination: "JFK",
    departingDate: "2026-06-26",
    ticketCategory: "CAT C",
    cabinClass: "Economy",
  };

  const mockFlights = [
    {
      flightNumber: "EK203",
      departTime: "02:50",
      arriveTime: "08:50",
      duration: "14 hours 00 minutes",
      aircraft: "Airbus A380",
      availableSeats: 4,
      capacity: { F: 14, J: 76, Y: 427 },
      seats: { F: "-", J: 3, Y: 4 },
    },
    {
      flightNumber: "EK205",
      departTime: "09:45",
      arriveTime: "15:20",
      duration: "14 hours 35 minutes",
      aircraft: "Boeing 777",
      availableSeats: 0,
      capacity: { F: 8, J: 42, Y: 310 },
      seats: { F: "-", J: 0, Y: 0 },
    },
    {
      flightNumber: "EK207",
      departTime: "14:30",
      arriveTime: "20:10",
      duration: "14 hours 40 minutes",
      aircraft: "Airbus A380",
      availableSeats: 9,
      capacity: { F: 14, J: 76, Y: 399 },
      seats: { F: "-", J: 2, Y: 9 },
    },
  ];

  return (
    <section className="flight-options-view">
      <div className="flight-options-view__topbar">
        <button
          className="flight-options-view__back"
          type="button"
          onClick={onChangeSearch}
        >
          ← Change search
        </button>

        <span className="flight-options-view__pill">
          {details.ticketCategory}
        </span>
      </div>

      <div className="flight-options-view__header">
        <div>
          <p className="flight-options-view__eyebrow">FLIGHT OPTIONS</p>
          <h1 className="flight-options-view__title">Select your flight</h1>
          <p className="flight-options-view__route">
            {details.departure} to {details.destination} · {details.cabinClass}
          </p>
        </div>

        <button className="flight-options-view__filter" type="button">
          Filter
        </button>
      </div>

      <div className="flight-options-view__list">
        {mockFlights.map((flight) => {
          const hasSeats = flight.availableSeats > 0;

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
                    {hasSeats
                      ? `${flight.availableSeats} seats available`
                      : "No seats available"}
                  </p>
                  <span>{details.ticketCategory} · {details.cabinClass}</span>
                </div>

                <button
                  className={
                    hasSeats
                      ? "flight-options-view__select"
                      : "flight-options-view__select flight-options-view__select--disabled"
                  }
                  type="button"
                  disabled={!hasSeats}
                >
                  {hasSeats ? "Select Flight" : "No Seats Available"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default FlightOptionsView;