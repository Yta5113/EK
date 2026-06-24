import "./ProfileView.scss";

const ProfileView = () => {
  return (
    <section className="profile-view">
      <div className="profile-view__header">
        <p className="profile-view__eyebrow">MY TREKS</p>
        <h1>Profile & Settings</h1>
      </div>

      <div className="profile-view__grid">
        <article className="profile-view__card profile-view__card--main">
          <div className="profile-view__avatar">YT</div>
          <div>
            <h2>Yousuf Abdulla</h2>
            <p>Frontend Engineering Intern · TREKS Team</p>
            <span>Employee ID: 399009124</span>
          </div>
        </article>

        <article className="profile-view__card">
          <h3>Ticket Eligibility</h3>
          <p>Concessional Tickets</p>
          <strong>CAT A · CAT C · Friends · SRC</strong>
        </article>

        <article className="profile-view__card">
          <h3>Friends Tickets</h3>
          <p>Calendar year allowance</p>
          <strong>10 tickets remaining</strong>
        </article>

        <article className="profile-view__card">
          <h3>Preferences</h3>
          <p>Theme</p>
          <strong>Light mode</strong>
        </article>
      </div>
    </section>
  );
};

export default ProfileView;