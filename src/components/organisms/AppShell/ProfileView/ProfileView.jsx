import profileAvatar from "../../../../assets/profile-avatar.png";
import "./ProfileView.scss";
import { PROFILE_TEXT } from "../../../../data/resourceMap";

const ProfileView = () => {
  return (
    <section className="profile-view">
      <div className="profile-view__intro">
        <p className="profile-view__eyebrow">{PROFILE_TEXT.eyebrow}</p>
        <h1 className="profile-view__title">{PROFILE_TEXT.title}</h1>
      </div>

      <section className="profile-view__card profile-view__card--main">
        <div className="profile-view__avatar">
          <img src={profileAvatar} alt="Profile" />
        </div>

        <div className="profile-view__user-info">
          <h2>Yousef Thani</h2>
          <p>Frontend Engineering Intern · TREKS Team</p>
          <span>Product Delivery</span>
        </div>
      </section>

      <section className="profile-view__grid">
        <article className="profile-view__card profile-view__stat-card">
          <p>Concessional Tickets</p>
          <h3>CAT A · CAT C</h3>
          <span>Friends · SRC</span>
        </article>

        <article className="profile-view__card profile-view__stat-card">
          <p>Calendar year allowance</p>
          <h3>10 tickets</h3>
          <span>remaining</span>
        </article>

        <article className="profile-view__card profile-view__stat-card">
          <p>Travel eligibility</p>
          <h3>Active</h3>
          <span>Staff travel profile</span>
        </article>

        <article className="profile-view__card profile-view__stat-card">
          <p>Default cabin</p>
          <h3>Economy</h3>
          <span>Can be changed</span>
        </article>
      </section>
    </section>
  );
};

export default ProfileView;