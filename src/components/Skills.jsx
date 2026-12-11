import PageBadge from "./PageBadge";
import SkillBar from "./SkillBar";
import withPageTitle from "../hoc/withPageTitle";
import { skillGroups, softSkills } from "../data/skills";
import magician from "../assets/card-magician.svg";

function Skills() {
  return (
    <>
      <PageBadge art={magician} alt="The Magician card art" eyebrow="I · The Magician" title="Skills" />
      <p className="lead">
        What I can do, grouped by the hat I&apos;m wearing at the time. Bars show how comfortable I am, not how perfect I am.
      </p>

      <div className="grid gap-x-12 md:grid-cols-2">
        {skillGroups.map(({ title, skills }) => (
          <section className="mt-10" key={title}>
            <h2 className="heading text-2xl! text-accent">{title}</h2>
            {skills.map((skill) => (
              <SkillBar key={skill.name} {...skill} />
            ))}
          </section>
        ))}

        <section className="mt-10">
          <h2 className="heading text-2xl! text-accent">Soft Skills</h2>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <span className="tag" key={skill}>{skill}</span>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default withPageTitle(Skills, "Skills");
