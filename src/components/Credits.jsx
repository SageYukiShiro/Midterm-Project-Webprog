import withPageTitle from "../hoc/withPageTitle";
import CreditList from "./CreditList";
import { projects } from "../data/projects";
import { aiAssists, imageCredits, libraries, music, techniques } from "../data/credits";

function Credits() {
  return (
    <>
      <p className="eyebrow">Behind the deck</p>
      <h1 className="heading">Credits &amp; resources</h1>
      <p className="lead">Everything this site borrowed, installed, or had help with.</p>

      <section className="mt-14">
        <h2 className="heading">Music</h2>
        <div className="card">
          <h3 className="card-title">{music.title}</h3>
          <p>{music.by}</p>
          <p className="text-mist">{music.note}</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="heading">Images</h2>
        <ul className="max-w-[62ch] divide-y divide-dashed divide-mist/30 text-mist [&>li]:py-2.5">
          {imageCredits.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="heading">Project by project</h2>
        <p className="lead">Know who made something marked as unidentified? Email me and I&apos;ll credit them, or take it down.</p>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map(({ id, title, credits }) => (
            <div className="card" key={id}>
              <h3 className="card-title">{title}</h3>
              <CreditList items={credits} />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="heading">Libraries &amp; tools</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {libraries.map((lib) => (
            <div className="card" key={lib.name}>
              <h3 className="card-title">{lib.name}</h3>
              <p className="text-mist">{lib.use}</p>
              <a href={lib.url} target="_blank" rel="noreferrer">
                {lib.url.replace("https://", "")}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="heading">AI assistance</h2>
        <p className="lead">AI helped write parts of this code. Here is what it did, and the original chat where a link is given.</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aiAssists.map((item) => (
            <div className="card" key={item.tool}>
              <h3 className="card-title">{item.tool}</h3>
              <p>{item.used}</p>
              {item.parts.length > 0 && (
                <ul className="my-3 list-disc pl-5 text-sm text-mist">
                  {item.parts.map((part) => (
                    <li key={part}>{part}</li>
                  ))}
                </ul>
              )}
              {item.url ? (
                <a href={item.url} target="_blank" rel="noreferrer">
                  View the query &amp; response →
                </a>
              ) : (
                import.meta.env.DEV && <p className="mt-2 font-mono text-xs text-accent-2">⚠ Add this chat's link in src/data/credits.js</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="heading">Beyond the lectures</h2>
        <ul className="max-w-[62ch] divide-y divide-dashed divide-mist/30 text-mist [&>li]:py-2.5">
          {techniques.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default withPageTitle(Credits, "Credits");
