import { useState } from "react";
import "./PlanTripView.scss";
import {
  PLAN_TRIP_FIELDS,
  PLAN_TRIP_TEXT,
  TRIP_TYPES,
} from "@config/resourceMap";
import { searchAirports } from "@services/airportService";
import { addDaysISODate, getTodayISODate } from "@utils/date";
import AppButton from "@atoms/AppButton";
import AvailabilityCalendar from "./AvailabilityCalendar";

const PlanTripView = ({ onSearchFlights }) => {
  const [formData, setFormData] = useState(() => ({
    tripType: "Return",
    ticketType: "Concessional Ticket",
    ticketCategory: "CAT C",
    departure: "",
    destination: "",
    departingDate: addDaysISODate(1),
    returningDate: addDaysISODate(3),
    cabinClass: "Economy",
  }));

  const [airportOptions, setAirportOptions] = useState({
    departure: [],
    destination: [],
  });

  const [activeAirportField, setActiveAirportField] = useState(null);
  const [activeDateField, setActiveDateField] = useState(null);

  const todayDateString = getTodayISODate();

  const runAirportSearch = async (fieldName, value) => {
    const matchingField = PLAN_TRIP_FIELDS.find(
      (field) => field.name === fieldName
    );

    if (matchingField?.source !== "emiratesRoutes") {
      return;
    }

    // No text typed yet -> "browse all" Emirates-served airports instead of
    // a ranked top-8 search result.
    const results = await searchAirports(value, value?.trim() ? 8 : 150);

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
      [fieldName]: airport.code,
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

  const handleOpenDateField = (fieldName) => {
    setActiveDateField(fieldName);
  };

  const handleCloseDateField = () => {
    setActiveDateField(null);
  };

  const handleSelectAvailabilityDate = (dateString) => {
    if (!activeDateField) {
      return;
    }

    setFormData((previousData) => {
      const nextData = { ...previousData, [activeDateField]: dateString };

      // Keep returningDate valid if the newly picked departingDate moved past it.
      if (
        activeDateField === "departingDate" &&
        previousData.returningDate &&
        previousData.returningDate < dateString
      ) {
        nextData.returningDate = dateString;
      }

      return nextData;
    });

    setActiveDateField(null);
  };

  const datePopupRoute =
    activeDateField === "returningDate"
      ? { departure: formData.destination, destination: formData.departure }
      : { departure: formData.departure, destination: formData.destination };

  const datePopupMinDate =
    activeDateField === "returningDate"
      ? formData.departingDate && formData.departingDate > todayDateString
        ? formData.departingDate
        : todayDateString
      : todayDateString;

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
                      type={field.type === "date" ? "text" : field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      onFocus={() => {
                        if (field.type === "date") {
                          handleOpenDateField(field.name);
                        } else {
                          runAirportSearch(field.name, formData[field.name]);
                        }
                      }}
                      placeholder={field.placeholder}
                      autoComplete="off"
                      readOnly={field.type === "date"}
                      className={
                        field.type === "date"
                          ? "plan-trip-view__date-input"
                          : undefined
                      }
                    />

                    {field.type === "date" && (
                      <button
                        type="button"
                        className="plan-trip-view__date-icon"
                        onClick={() => handleOpenDateField(field.name)}
                        aria-label={`Open ${field.label.toLowerCase()} calendar`}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <rect x="3" y="5" width="18" height="16" rx="3" />
                          <path d="M3 10h18" />
                          <path d="M8 3v4" />
                          <path d="M16 3v4" />
                        </svg>
                      </button>
                    )}

                    {field.source === "emiratesRoutes" && (
                      <button
                        type="button"
                        className="plan-trip-view__airport-toggle"
                        onClick={() =>
                          runAirportSearch(field.name, formData[field.name])
                        }
                        aria-label={`Show ${field.label.toLowerCase()} options`}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </button>
                    )}

                    {field.source === "emiratesRoutes" &&
                      activeAirportField === field.name && (
                        <div className="plan-trip-view__airport-menu">
                          {airportOptions[field.name]?.length > 0 ? (
                            airportOptions[field.name].map((airport) => (
                              <button
                                key={`${field.name}-${airport.code}`}
                                className="plan-trip-view__airport-option"
                                type="button"
                                onClick={() =>
                                  handleSelectAirport(field.name, airport)
                                }
                              >
                                <strong>{airport.code}</strong>
                                <span>{airport.name}</span>
                                <small>
                                  {[airport.city, airport.country]
                                    .filter(Boolean)
                                    .join(", ")}
                                </small>
                              </button>
                            ))
                          ) : (
                            <div className="plan-trip-view__airport-empty">
                              No airports found
                            </div>
                          )}
                        </div>
                      )}

                    {field.type === "date" && activeDateField === field.name && (
                      <AvailabilityCalendar
                        departure={datePopupRoute.departure}
                        destination={datePopupRoute.destination}
                        selectedDate={formData[field.name]}
                        onSelectDate={handleSelectAvailabilityDate}
                        minDate={datePopupMinDate}
                        onClose={handleCloseDateField}
                      />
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