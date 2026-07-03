import { useEffect, useState } from "react";
import TrekBot from "../../molecules/TrekBot";
import PlanTripView from "./PlanTripView";
import FlightOptionsView from "./FlightOptionsView";
import ProfileView from "./ProfileView";
import "./AppShell.scss";
import treksLogo from "../../../assets/treks-logo-horizontal.svg";
import profileAvatar from "../../../assets/profile-avatar.png";

const AppShell = () => {
  const [activeView, setActiveView] = useState("plan");
  const [searchDetails, setSearchDetails] = useState(null);
  const [theme, setTheme] = useState(() => {
  return localStorage.getItem("treks-theme") || "dark";
  });
  useEffect(() => {
  localStorage.setItem("treks-theme", theme);
  } , [theme]);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const notifications = [
    {
      id: 1,
      type: "Flight",
      title: "EK203 seat availability updated",
      message: "Economy seats are now limited for DXB to JFK on 26 Jun.",
      time: "10 min ago",
    },
    {
      id: 2,
      type: "Event",
      title: "TREKS maintenance window",
      message: "Some staff travel services may be unavailable tonight.",
      time: "Today",
    },
    {
      id: 3,
      type: "Policy",
      title: "CAT C reminder",
      message: "Check ticket validity before confirming your booking.",
      time: "Yesterday",
    },
  ];

  const handleSearchFlights = (details) => {
    setSearchDetails(details);
    setActiveView("options");
  };

  const handleChangeSearch = () => {
    setActiveView("plan");
  };

  const handleToggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  return (
    <main className={`app-shell app-shell--${theme}`}>
      <header className="app-shell__header">
        <div className="app-shell__brand">
          <div className="app-shell__logo">
            <img src={treksLogo} alt="TREKS logo" />
          </div>

          <div>
            <p className="app-shell__greeting">Hi Yousef 👋</p>
            <p className="app-shell__subtext">Here’s what’s next</p>
          </div>
        </div>

        <nav className="app-shell__nav">
          <button
            className={
              activeView === "plan"
                ? "app-shell__nav-button app-shell__nav-button--active"
                : "app-shell__nav-button"
            }
            onClick={() => setActiveView("plan")}
            type="button"
          >
            Plan Trip
          </button>

          <button
            className={
              activeView === "profile"
                ? "app-shell__nav-button app-shell__nav-button--active"
                : "app-shell__nav-button"
            }
            onClick={() => setActiveView("profile")}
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
              onClick={() =>
                setIsNotificationOpen((previousValue) => !previousValue)
              }
            >
              <svg
                className="app-shell__notification-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 22a2.6 2.6 0 0 0 2.55-2.1h-5.1A2.6 2.6 0 0 0 12 22Z" />
                <path d="M18.4 16.5l-1.2-1.8V10a5.2 5.2 0 0 0-3.9-5.05V4a1.3 1.3 0 0 0-2.6 0v.95A5.2 5.2 0 0 0 6.8 10v4.7l-1.2 1.8A1 1 0 0 0 6.45 18h11.1a1 1 0 0 0 .85-1.5Z" />
              </svg>

              <span className="app-shell__notification-dot" />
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
                    onClick={() => setIsNotificationOpen(false)}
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
            onClick={() => setActiveView("profile")}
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
          />
        )}

        {activeView === "profile" && <ProfileView />}
      </section>

      <nav className="app-shell__bottom-nav">
        <button
          className={
            activeView === "plan"
              ? "app-shell__bottom-button app-shell__bottom-button--active"
              : "app-shell__bottom-button"
          }
          onClick={() => setActiveView("plan")}
          type="button"
        >
          <span>⌂</span>
          Home
        </button>

        <button
          className={
            activeView === "options"
              ? "app-shell__bottom-button app-shell__bottom-button--active"
              : "app-shell__bottom-button"
          }
          onClick={() => setActiveView("options")}
          type="button"
          disabled={!searchDetails}
        >
          <span>▣</span>
          Flights
        </button>

        <button
          className={
            activeView === "profile"
              ? "app-shell__bottom-button app-shell__bottom-button--active"
              : "app-shell__bottom-button"
          }
          onClick={() => setActiveView("profile")}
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