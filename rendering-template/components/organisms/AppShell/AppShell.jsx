import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TrekBot from "@common/TrekBot";
import PlanTripView from "./PlanTripView";
import FlightOptionsView from "./FlightOptionsView";
import CheckoutView from "./CheckoutView";
import ManageBookingView from "./ManageBookingView";
import ProfileView from "./ProfileView";
import "./AppShell.scss";
import treksLogo from "@assets/treks-logo-horizontal.svg";
import profileAvatar from "@assets/profile-avatar.png";
import {
  selectActiveView,
  selectTheme,
  setActiveView,
  toggleTheme,
} from "@store/slices/appSlice";
import {
  selectSearchDetails,
  selectCurrentSelectionLeg,
  setSearchDetails,
  addFlightLeg,
  setCurrentSelectionLeg,
  resetFlightSelection,
  setFlightOptions,
  setTripLoading,
  setTripError,
} from "@store/slices/tripSlice";
import {
  selectIsNotificationOpen,
  selectNotifications,
  selectUnreadCount,
  toggleNotifications,
  closeNotifications,
} from "@store/slices/notificationSlice";
import { searchFlights } from "@services/flightService";
import { MOCK_FLIGHT_OPTIONS } from "@config/resourceMap";

const AppShell = () => {
  const dispatch = useDispatch();
  const activeView = useSelector(selectActiveView);
  const theme = useSelector(selectTheme);
  const searchDetails = useSelector(selectSearchDetails);
  const currentSelectionLeg = useSelector(selectCurrentSelectionLeg);

  const isSearchActive =
    activeView === "plan" || activeView === "options" || activeView === "checkout";

  const isNotificationOpen = useSelector(selectIsNotificationOpen);
  const notifications = useSelector(selectNotifications);
  const unreadCount = useSelector(selectUnreadCount);

  useEffect(() => {
  localStorage.setItem("treks-theme", theme);
  } , [theme]);

  const runFlightSearch = async (details) => {
    dispatch(setTripLoading(true));
    dispatch(setTripError(null));

    try {
      const flights = await searchFlights(details);
      dispatch(setFlightOptions(flights));
    } catch (error) {
      dispatch(setFlightOptions(MOCK_FLIGHT_OPTIONS));
      dispatch(setTripError(error.message));
    } finally {
      dispatch(setTripLoading(false));
    }
  };

  const handleSearchFlights = async (details) => {
    dispatch(setSearchDetails(details));
    dispatch(resetFlightSelection());
    dispatch(setActiveView("options"));

    await runFlightSearch(details);
  };

  const handleChangeSearch = () => {
    dispatch(setActiveView("plan"));
  };

  const buildFlightLeg = (flight, legType, details) => ({
    legType,
    flightNumber: flight.flightNumber,
    departure: flight.departure || details?.departure,
    destination: flight.destination || details?.destination,
    departingDate: flight.departingDate || details?.departingDate,
    departTime: flight.departTime,
    arriveTime: flight.arriveTime,
    duration: flight.duration,
    aircraft: flight.aircraft,
    terminal: flight.terminal,
    availableSeats: flight.availableSeats,
    availabilityStatus: flight.availabilityStatus,
    probabilityLabel: flight.probabilityLabel,
  });

  const handleSelectFlight = async (flight) => {
    const isReturnTrip =
      searchDetails?.tripType === "Return" && Boolean(searchDetails?.returningDate);

    if (!isReturnTrip || currentSelectionLeg === "return") {
      const legType = isReturnTrip ? "return" : "outbound";
      dispatch(addFlightLeg(buildFlightLeg(flight, legType, searchDetails)));
      dispatch(setActiveView("checkout"));
      return;
    }

    dispatch(addFlightLeg(buildFlightLeg(flight, "outbound", searchDetails)));
    dispatch(setCurrentSelectionLeg("return"));

    const returnSearchDetails = {
      ...searchDetails,
      departure: searchDetails.destination,
      destination: searchDetails.departure,
      departingDate: searchDetails.returningDate,
    };

    dispatch(setSearchDetails(returnSearchDetails));
    await runFlightSearch(returnSearchDetails);
  };

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  return (
    <main className={`app-shell app-shell--${theme}`}>
      <header className="app-shell__header">
        <div className="app-shell__brand">
          <div className="app-shell__logo">
            <img src={treksLogo} alt="TREKS logo" />
          </div>

          <div>
            <p className="app-shell__greeting">Hi Mohammed 👋</p>
            <p className="app-shell__subtext">Here’s what’s next</p>
          </div>
        </div>

        <nav className="app-shell__nav">
          <button
            className={
              isSearchActive
                ? "app-shell__nav-button app-shell__nav-button--active"
                : "app-shell__nav-button"
            }
            onClick={() => dispatch(setActiveView("plan"))}
            type="button"
          >
            Search
          </button>

          <button
            className={
              activeView === "manageBooking"
                ? "app-shell__nav-button app-shell__nav-button--active"
                : "app-shell__nav-button"
            }
            onClick={() => dispatch(setActiveView("manageBooking"))}
            type="button"
          >
            Manage Booking
          </button>

          <button
            className={
              activeView === "profile"
                ? "app-shell__nav-button app-shell__nav-button--active"
                : "app-shell__nav-button"
            }
            onClick={() => dispatch(setActiveView("profile"))}
            type="button"
          >
            Profile
          </button>
        </nav>

        <div className="app-shell__actions">
          <div className="app-shell__notification-wrap">
            <button
              className="app-shell__notification-button"
              type="button"
              aria-label="Open notifications"
              onClick={() => dispatch(toggleNotifications())}
            >
              <svg
                className="app-shell__notification-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 22a2.6 2.6 0 0 0 2.55-2.1h-5.1A2.6 2.6 0 0 0 12 22Z" />
                <path d="M18.4 16.5l-1.2-1.8V10a5.2 5.2 0 0 0-3.9-5.05V4a1.3 1.3 0 0 0-2.6 0v.95A5.2 5.2 0 0 0 6.8 10v4.7l-1.2 1.8A1 1 0 0 0 6.45 18h11.1a1 1 0 0 0 .85-1.5Z" />
              </svg>

              {unreadCount > 0 && (
                <span className="app-shell__notification-dot" />
              )}
            </button>

            {isNotificationOpen && (
              <div className="app-shell__notification-panel">
                <div className="app-shell__notification-header">
                  <div>
                    <p>Notifications</p>
                    <span>Latest TREKS updates</span>
                  </div>

                  <button
                    className="app-shell__notification-close"
                    type="button"
                    aria-label="Close notifications"
                    onClick={() => dispatch(closeNotifications())}
                  >
                    ×
                  </button>
                </div>

                <div className="app-shell__notification-list">
                  {notifications.map((notification) => (
                    <article
                      className="app-shell__notification-item"
                      key={notification.id}
                    >
                      <div className="app-shell__notification-type">
                        {notification.type}
                      </div>

                      <div>
                        <h3>{notification.title}</h3>
                        <p>{notification.message}</p>
                        <span>{notification.time}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            className="app-shell__theme-button"
            onClick={handleToggleTheme}
            type="button"
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>

          <button
            className="app-shell__profile-button"
            onClick={() => dispatch(setActiveView("profile"))}
            type="button"
            aria-label="Open profile"
          >
            <img src={profileAvatar} alt="Profile" />
          </button>
        </div>
      </header>

      <section className="app-shell__content">
        {activeView === "plan" && (
          <PlanTripView onSearchFlights={handleSearchFlights} />
        )}

        {activeView === "options" && (
          <FlightOptionsView
            searchDetails={searchDetails}
            onChangeSearch={handleChangeSearch}
            onSelectFlight={handleSelectFlight}
          />
        )}

        {activeView === "checkout" && <CheckoutView />}

        {activeView === "manageBooking" && <ManageBookingView />}

        {activeView === "profile" && <ProfileView />}
      </section>

      <nav className="app-shell__bottom-nav">
        <button
          className={
            isSearchActive
              ? "app-shell__bottom-button app-shell__bottom-button--active"
              : "app-shell__bottom-button"
          }
          onClick={() => dispatch(setActiveView("plan"))}
          type="button"
        >
          <span>⌂</span>
          Search
        </button>

        <button
          className={
            activeView === "manageBooking"
              ? "app-shell__bottom-button app-shell__bottom-button--active"
              : "app-shell__bottom-button"
          }
          onClick={() => dispatch(setActiveView("manageBooking"))}
          type="button"
        >
          <span>▤</span>
          Manage Booking
        </button>

        <button
          className={
            activeView === "profile"
              ? "app-shell__bottom-button app-shell__bottom-button--active"
              : "app-shell__bottom-button"
          }
          onClick={() => dispatch(setActiveView("profile"))}
          type="button"
        >
          <span>◉</span>
          Profile
        </button>
      </nav>

      <TrekBot />
    </main>
  );
};

export default AppShell;