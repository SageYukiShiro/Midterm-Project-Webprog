import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import withPageTitle from "../hoc/withPageTitle";
import { profile } from "../data/profile";
import Certificates from "./Certificates";
import avatar from "../assets/avatar.jpg";

function About() {
  return (
    <>
      <div className="grid items-center gap-10 text-center md:grid-cols-[240px_1fr] md:text-left">
        <img
          className="mx-auto size-44 animate-float rounded-full object-cover ring-6 ring-accent/15 md:size-60"
          src={avatar}
          alt={`Photo of ${profile.legalName}`}
        />
        <div>
          <p className="eyebrow">0 · The Fool · Student, Writer, Developer</p>
          <h1 className="my-2 text-4xl font-bold md:text-5xl">
            Hi, I&apos;m <em className="text-accent not-italic">{profile.legalName}!</em>
          </h1>
          <p className="mb-3 text-lg text-mist">{profile.tagline}</p>
          <StatusBadge school={profile.school} />
          <p>{profile.bio}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link className="btn btn-solid" to="/projects">See my work</Link>
            <Link className="btn" to="/contact">Say hello</Link>
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="heading">The short version</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {profile.facts.map(({ title, main, note }) => (
            <div className="card" key={title}>
              <h3 className="card-title">{title}</h3>
              <p>{main}</p>
              <p className="text-sm text-mist">{note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="heading">Certificates</h2>
        <Certificates />
      </section>

      <section className="mt-16">
        <h2 className="heading">The plot twist</h2>
        <p className="lead">{profile.twist}</p>
        <blockquote className="mt-6 rounded-r-2xl border-l-4 border-accent bg-accent/10 px-6 py-4 text-lg text-accent italic">
          {profile.longGame}
        </blockquote>
      </section>
    </>
  );
}

export default withPageTitle(About, "About");
