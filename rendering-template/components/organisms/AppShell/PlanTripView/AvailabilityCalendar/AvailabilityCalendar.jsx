import { useEffect, useMemo, useRef, useState } from "react";
import "./AvailabilityCalendar.scss";
import { getAvailabilityCalendar } from "@services/flightService";
import {
  getCurrentMonthString,
  getMonthString,
  getTodayISODate,
  parseISODate,
  toISODate,
} from "@utils/date";

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const MONTH_LABEL_FORMATTER = new Intl.DateTimeFormat(undefined, {
  month: "long",
  year: "numeric",
});

const STATUS_LEGEND = [
  { status: "confirmed", label: "Available" },
  { status: "waitlist", label: "Waitlist" },
  { status: "lowProbability", label: "Low probability" },
  { status: "unavailable", label: "No availability" },
];

const buildCalendarCells = (monthString) => {
  const [year, month] = monthString.split("-").map(Number);
  const firstOfMonth = new Date(year, month - 1, 1);
  const daysInMonth = new Date(year, month, 0).getDate();
  const leadingBlanks = firstOfMonth.getDay();

  const cells = Array.from({ length: leadingBlanks }, () => null);

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(toISODate(new Date(year, month - 1, day)));
  }

  return cells;
};

const shiftMonthString = (monthString, offset) => {
  const [year, month] = monthString.split("-").map(Number);
  const shifted = new Date(year, month - 1 + offset, 1);

  return getMonthString(shifted);
};

const AvailabilityCalendar = ({
  departure,
  destination,
  selectedDate,
  onSelectDate,
  minDate,
  onClose,
}) => {
  const containerRef = useRef(null);
  const currentMonthString = getCurrentMonthString();
  const effectiveMinDate = minDate || getTodayISODate();

  const [displayMonth, setDisplayMonth] = useState(() =>
    selectedDate ? getMonthString(parseISODate(selectedDate)) : currentMonthString
  );
  const [availabilityDays, setAvailabilityDays] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    if (!departure || !destination) {
      return undefined;
    }

    let isCancelled = false;

    const fetchAvailability = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const days = await getAvailabilityCalendar({
          departure,
          destination,
          month: displayMonth,
        });

        if (!isCancelled) {
          setAvailabilityDays(days || []);
        }
      } catch (requestError) {
        if (!isCancelled) {
          setAvailabilityDays([]);
          setError(requestError.message);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchAvailability();

    return () => {
      isCancelled = true;
    };
  }, [departure, destination, displayMonth]);

  const availabilityByDate = useMemo(() => {
    const map = {};

    availabilityDays.forEach((day) => {
      map[day.date] = day;
    });

    return map;
  }, [availabilityDays]);

  const cells = useMemo(() => buildCalendarCells(displayMonth), [displayMonth]);

  const handlePreviousMonth = () => {
    setDisplayMonth((previousMonth) => shiftMonthString(previousMonth, -1));
  };

  const handleNextMonth = () => {
    setDisplayMonth((previousMonth) => shiftMonthString(previousMonth, 1));
  };

  const monthLabel = MONTH_LABEL_FORMATTER.format(
    new Date(`${displayMonth}-01T00:00:00`)
  );

  return (
    <div className="availability-calendar" ref={containerRef}>
      <div className="availability-calendar__header">
        <button
          type="button"
          className="availability-calendar__nav"
          onClick={handlePreviousMonth}
          disabled={displayMonth <= currentMonthString}
          aria-label="Previous month"
        >
          ‹
        </button>

        <strong className="availability-calendar__month-label">
          {monthLabel}
        </strong>

        <button
          type="button"
          className="availability-calendar__nav"
          onClick={handleNextMonth}
          aria-label="Next month"
        >
          ›
        </button>

        <button
          type="button"
          className="availability-calendar__close"
          onClick={onClose}
          aria-label="Close calendar"
        >
          ×
        </button>
      </div>

      {!departure || !destination ? (
        <p className="availability-calendar__helper">
          Enter departure and destination to view availability.
        </p>
      ) : (
        <>
          {isLoading && (
            <p className="availability-calendar__helper">
              Loading availability...
            </p>
          )}

          {!isLoading && error && (
            <p className="availability-calendar__helper availability-calendar__helper--error">
              Unable to load availability right now.
            </p>
          )}

          {!isLoading && !error && availabilityDays.length === 0 && (
            <p className="availability-calendar__helper">
              No availability found for this route yet.
            </p>
          )}

          {!isLoading && (
            <>
              <div className="availability-calendar__weekdays">
                {WEEKDAY_LABELS.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>

              <div className="availability-calendar__grid">
                {cells.map((iso, index) => {
                  if (!iso) {
                    return (
                      <div
                        key={`blank-${index}`}
                        className="availability-calendar__cell availability-calendar__cell--blank"
                      />
                    );
                  }

                  const day = availabilityByDate[iso];
                  const isDisabled = iso < effectiveMinDate;
                  const isSelected = selectedDate === iso;
                  const statusModifier = isDisabled
                    ? null
                    : day
                      ? day.status
                      : "no-data";

                  const className = [
                    "availability-calendar__cell",
                    isDisabled && "availability-calendar__cell--disabled",
                    statusModifier &&
                      `availability-calendar__cell--${statusModifier}`,
                    isSelected && "availability-calendar__cell--selected",
                  ]
                    .filter(Boolean)
                    .join(" ");

                  return (
                    <button
                      key={iso}
                      type="button"
                      className={className}
                      disabled={isDisabled}
                      onClick={() => onSelectDate(iso)}
                      title={
                        day?.probabilityLabel ||
                        (isDisabled ? "Unavailable date" : "No availability data")
                      }
                    >
                      {Number(iso.slice(-2))}
                    </button>
                  );
                })}
              </div>

              <div className="availability-calendar__legend">
                {STATUS_LEGEND.map(({ status, label }) => (
                  <span
                    className="availability-calendar__legend-item"
                    key={status}
                  >
                    <i
                      className={`availability-calendar__swatch availability-calendar__swatch--${status}`}
                    />
                    {label}
                  </span>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default AvailabilityCalendar;
