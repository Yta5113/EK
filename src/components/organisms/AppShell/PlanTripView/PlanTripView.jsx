import { useState } from "react";
import "./PlanTripView.scss";
import {
  PLAN_TRIP_FIELDS,
  PLAN_TRIP_TEXT,
  TRIP_TYPES,
} from "@config/resourceMap";
import { searchEmiratesAirports } from "@services/airportService";
import AppButton from "@atoms/AppButton";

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

  const [airportOptions, setAirportOptions] = useState({
    departure: [],
    destination: [],
  });

  const [activeAirportField, setActiveAirportField] = useState(null);

  const runAirportSearch = async (fieldName, value) => {
    const matchingField = PLAN_TRIP_FIELDS.find(
      (field) => field.name === fieldName
    );

    if (matchingField?.source !== "emiratesRoutes") {
      return;
    }

    const results = await searchEmiratesAirports({
      fieldName,
      searchText: value,
      originIata: fieldName === "destination" ? formData.departure : value,
    });

    setAirportOptions((previousOptions) => ({
      ...previousOptions,
      [fieldName]: results,
      ...(fieldName === "departure" ? { destination: [] } : {}),
    }));

    setActiveAirportField(fieldName);
  };

  const handleChange = async (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => {
      const nextData = {
        ...previousData,
        [name]: value,
      };

      if (name === "departure") {
        nextData.destination = "";
      }

      return nextData;
    });

    await runAirportSearch(name, value);
  };

  const handleSelectAirport = (fieldName, airport) => {
    setFormData((previousData) => ({
      ...previousData,
      [fieldName]: airport.iata,
      ...(fieldName === "departure" ? { destination: "" } : {}),
    }));

    setAirportOptions((previousOptions) => ({
      ...previousOptions,
      [fieldName]: [],
      ...(fieldName === "departure" ? { destination: [] } : {}),
    }));

    setActiveAirportField(null);
  };

  const handleTripTypeChange = (tripType) => {
    setFormData((previousData) => ({
      ...previousData,
      tripType,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearchFlights(formData);
  };

  return (
    <section className="plan-trip-view">
      <div className="plan-trip-view__intro">
        <p className="plan-trip-view__eyebrow">{PLAN_TRIP_TEXT.eyebrow}</p>
        <h1 className="plan-trip-view__title">{PLAN_TRIP_TEXT.title}</h1>
        <p className="plan-trip-view__description">
          {PLAN_TRIP_TEXT.description}
        </p>
      </div>

      <form className="plan-trip-view__card" onSubmit={handleSubmit}>
        <div className="plan-trip-view__tabs">
          {TRIP_TYPES.map((type) => (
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

        <section className="plan-trip-view__grid">
          {PLAN_TRIP_FIELDS.map((field) => {
            if (
              field.showOnlyForTripType &&
              field.showOnlyForTripType !== formData.tripType
            ) {
              return null;
            }

            return (
              <div
                key={field.name}
                className={
                  field.fullWidth
                    ? "plan-trip-view__field plan-trip-view__field--full"
                    : "plan-trip-view__field"
                }
              >
                <span>{field.label}</span>

                {field.type === "select" ? (
                  <select
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                  >
                    {field.options.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                ) : (
                  <div className="plan-trip-view__input-wrap">
                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      onFocus={() =>
                        runAirportSearch(field.name, formData[field.name])
                      }
                      placeholder={field.placeholder}
                      autoComplete="off"
                    />

                    {field.source === "emiratesRoutes" &&
                      activeAirportField === field.name && (
                        <div className="plan-trip-view__airport-menu">
                          {airportOptions[field.name]?.length > 0 ? (
                            airportOptions[field.name].map((airport) => (
                              <button
                                key={`${field.name}-${airport.iata}`}
                                className="plan-trip-view__airport-option"
                                type="button"
                                onClick={() =>
                                  handleSelectAirport(field.name, airport)
                                }
                              >
                                <strong>{airport.iata}</strong>
                                <span>{airport.city || airport.name}</span>
                                <small>{airport.country}</small>
                              </button>
                            ))
                          ) : (
                            <div className="plan-trip-view__airport-empty">
                              No Emirates route options found
                            </div>
                          )}
                        </div>
                      )}
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {formData.tripType === "Multicity" && (
          <div className="plan-trip-view__notice">
            {PLAN_TRIP_TEXT.multicityMessage}
          </div>
        )}

        <div className="plan-trip-view__helper-row">
          <span>{formData.ticketCategory}</span>
          <span>{formData.ticketType}</span>
          <span>{formData.cabinClass}</span>
        </div>

        <AppButton
          variant="primary"
          type="submit"
          className="plan-trip-view__submit"
        >
          {PLAN_TRIP_TEXT.submitLabel}
        </AppButton>
      </form>
    </section>
  );
};

export default PlanTripView;``