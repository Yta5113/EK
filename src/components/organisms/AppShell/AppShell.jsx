import { useState } from "react";
import TrekBot from "../../molecules/TrekBot";
import PlanTripView from "./PlanTripView";
import FlightOptionsView from "./FlightOptionsView";
import ProfileView from "./ProfileView";
import "./AppShell.scss";

const AppShell = () => {
  const [activeView, setActiveView] = useState("plan");
  const [searchDetails, setSearchDetails] = useState(null);

  const handleSearchFlights = (details) => {
    setSearchDetails(details);
    setActiveView("options");
  };

  const handleChangeSearch = () => {
    setActiveView("plan");
  };

  return (
    <main className="app-shell">
      <header className="app-shell__header">
        <div className="app-shell__logo">TREKS</div>

        <nav className="app-shell__nav">
          <button
            className={
              activeView === "plan"
                ? "app-shell__nav-button app-shell__nav-button--active"
                : "app-shell__nav-button"
            }
            onClick={() => setActiveView("plan")}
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
          >
            Profile
          </button>
        </nav>

        <button
          className="app-shell__profile-button"
          onClick={() => setActiveView("profile")}
        >
          YT
        </button>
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

      <TrekBot />
    </main>
  );
};

export default AppShell;