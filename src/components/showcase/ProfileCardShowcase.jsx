import ProfileCardHTML from "../marketing/ProfileCard/ProfileCardHTML";
import ProfileCardReact from "../marketing/ProfileCard/ProfileCardReact";
import ProfileCardTailwind from "../marketing/ProfileCard/ProfileCardTailwind";
import profile from "../marketing/ProfileCard/profile.png";

const profileCardProps = {
  src: profile,
  width: 97,
  height: 97,
  name: "Sarah Dole",
  designation: "Front End Engineer @ Microsoft",
  bio: "I turn coffee into bugs which are fixed by someone else. Certified Stack Overflow and ChatGPT developer.",
};

export default function ProfileCardShowcase() {
  return (
    <section className="showcase">
      <h2 className="showcase-title">Profile Card</h2>
      <h3 className="showcase-subtitle">HTML + CSS</h3>
      <div className="showcase-center">
        <ProfileCardHTML />
      </div>

      <h3 className="showcase-subtitle">React + CSS</h3>
      <div className="showcase-center">
        <ProfileCardReact {...profileCardProps} />
      </div>

      <h3 className="showcase-subtitle">React + Tailwind CSS</h3>
      <div className="showcase-center">
        <ProfileCardTailwind {...profileCardProps} />
      </div>
    </section>
  );
}
