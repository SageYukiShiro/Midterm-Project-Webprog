import { memo } from "react";

function ProjectCard({ project, onOpen }) {
  const { title, blurb, image, alt, tags, featured, status } = project;

  return (
    <article
      className={`card flex flex-col gap-4 transition hover:-translate-y-1 hover:border-accent ${featured ? "border-accent-2! md:col-span-full md:flex-row md:items-center" : ""}`}
    >
      <img
        className={`aspect-[16/10] w-full rounded-xl border border-mist/25 object-cover ${featured ? "md:w-96" : ""}`}
        src={image}
        alt={alt}
        loading="lazy"
      />
      <div className="flex flex-1 flex-col items-start">
        <h3 className={`card-title ${featured ? "text-accent-2!" : ""}`}>{title}</h3>
        {status && <p className="mb-2 font-mono text-xs text-accent-2">● {status}</p>}
        <p>{blurb}</p>
        <div className="my-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>
        <button type="button" className="btn mt-auto" onClick={() => onOpen(project)}>Read more</button>
      </div>
    </article>
  );
}

// memo + useCallback in the parent means cards don't re-render when only the filter changes.
export default memo(ProjectCard);
