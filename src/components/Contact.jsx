import PageBadge from "./PageBadge";
import ContactForm from "./ContactForm";
import withPageTitle from "../hoc/withPageTitle";
import { profile } from "../data/profile";
import { Link } from "react-router-dom";
import star from "../assets/card-star.svg";
import avatar from "../assets/avatar.jpg";

const details = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", value: "SageYukiShiro", href: profile.github },
  { label: "School", value: profile.school },
  { label: "Based in", value: profile.location },
];

function Contact() {
  return (
    <>
      <PageBadge art={star} alt="The Star card art" eyebrow="XVII · The Star" title="Contact" />
      <p className="lead">Want to contact me or you just have a good book rec: my inbox is open.</p>

      <div className="mx-auto mt-10 max-w-md rounded-3xl border border-accent bg-linear-to-br from-lift to-ink-2 p-8 text-center">
        <img className="mx-auto mb-3 size-28 rounded-full object-cover" src={avatar} alt={`Photo of ${profile.legalName}`} />
        <h2 className="text-2xl font-bold">{profile.legalName}</h2>
        <p className="font-mono text-xs uppercase tracking-widest text-accent-2">{profile.role}</p>
        <ul className="mt-5 text-left">
          {details.map(({ label, value, href }) => (
            <li key={label} className="flex justify-between gap-3 border-t border-dashed border-mist/30 py-2.5 wrap-anywhere">
              <span className="font-mono text-xs uppercase text-mist">{label}</span>
              {href ? <a href={href}>{value}</a> : <span>{value}</span>}
            </li>
          ))}
        </ul>
      </div>

      <section className="mt-14">
        <h2 className="heading">Send a message</h2>
        <ContactForm />
      </section>

      <section className="card mt-14 text-center">
        <h2 className="mb-2 text-2xl font-bold">Not ready to write an email?</h2>
        <p className="lead mx-auto">Answer six questions, meet your Major Arcana, and leave a note as your card.</p>
        <Link className="btn btn-solid mt-3" to="/reading">Get your reading</Link>
      </section>
    </>
  );
}

export default withPageTitle(Contact, "Contact");
