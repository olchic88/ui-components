import ProfileCardHTML from "../marketing/ProfileCard/ProfileCardHTML";
import ProfileCardReact from "../marketing/ProfileCard/ProfileCardReact";
import ProfileCardTailwind from "../marketing/ProfileCard/ProfileCardTailwind";
import profile from "../marketing/ProfileCard/profile.png";

export default function ProfileCardShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Profile Card (HTML+CSS)</h2>
      <ProfileCardHTML />

      <h2 className="section-title">Profile Card (React)</h2>
      <ProfileCardReact
        src={profile}
        width={64}
        height={64}
        name="Sarah Dole"
        designation="Front End Engineer @ Microsoft"
        bio="I turn coffee into bugs which are fixed by someone else. Certified
          Stack Overflow and ChatGPT developer."
      />

      <h2 className="section-title">Profile Card (React+Tailwind)</h2>
      <ProfileCardTailwind
        src={profile}
        width={64}
        height={64}
        name="Sarah Dole"
        designation="Front End Engineer @ Microsoft"
        bio="I turn coffee into bugs which are fixed by someone else. Certified
          Stack Overflow and ChatGPT developer."
      />
    </section>
  );
}
