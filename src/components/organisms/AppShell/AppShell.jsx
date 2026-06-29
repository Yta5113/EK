import { useState } from "react";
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
  const [theme, setTheme] = useState("dark");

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