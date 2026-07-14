import profileAvatar from "@assets/profile-avatar.png";
import "./ProfileView.scss";
import { PROFILE_TEXT } from "@config/resourceMap";
import AppCard from "@atoms/AppCard";
import SectionHeader from "@atoms/SectionHeader";

const ProfileView = () => {
  return (
    <section className="profile-view">
      <SectionHeader
        eyebrow={PROFILE_TEXT.eyebrow}
        title={PROFILE_TEXT.title}
        description={PROFILE_TEXT.description}
      />

      <AppCard className="profile-view__card--main">
        <div className="profile-view__avatar">
          <img src={profileAvatar} alt="Profile" />
        </div>

        <div className="profile-view__user-info">
          <h2>Yousef Thani</h2>
          <p>Frontend Engineering Intern · TREKS Team</p>
          <span>Product Delivery</span>
        </div>
      </AppCard>

      <section className="profile-view__grid">
        <AppCard className="profile-view__stat-card">
          <p>Concessional Tickets</p>
          <h3>CAT A · CAT C</h3>
          <span>Friends · SRC</span>
        </AppCard>

        <AppCard className="profile-view__stat-card">
          <p>Calendar year allowance</p>
          <h3>10 tickets</h3>
          <span>remaining</span>
        </AppCard>

        <AppCard className="profile-view__stat-card">
          <p>Travel eligibility</p>
          <h3>Active</h3>
          <span>Staff travel profile</span>
        </AppCard>

        <AppCard className="profile-view__stat-card">
          <p>Default cabin</p>
          <h3>Economy</h3>
          <span>Can be changed</span>
        </AppCard>
      </section>
    </section>
  );
};

export default ProfileView;