import { useCallback, useMemo, useState } from "react";
import PageBadge from "./PageBadge";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import withPageTitle from "../hoc/withPageTitle";
import { categories, projects } from "../data/projects";
import empress from "../assets/card-empress.svg";

function Projects() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  // useMemo: only re-filter when the category or the search text changes.
  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter(
      ({ category, title, blurb, tags }) =>
        (filter === "all" || category === filter) && [title, blurb, ...tags].join(" ").toLowerCase().includes(query),
    );
  }, [filter, search]);

  const handleClose = useCallback(() => setSelected(null), []);

  return (
    <>
      <PageBadge art={empress} alt="The Empress card art" eyebrow="III · The Empress" title="Projects" />
      <p className="lead">A few things I&apos;ve built, planned, or am still writing.</p>

      <div className="my-6 flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter projects">
        {categories.map(({ id, label }) => (
          <button key={id} type="button" className="chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
        <input
          type="search"
          className="field mt-0! py-2! sm:ml-auto sm:w-60!"
          placeholder="Search projects…"
          aria-label="Search projects"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={setSelected} />
        ))}
      </div>
      {visible.length === 0 && <p className="text-center text-mist">No card matches that. Try another word.</p>}

      <ProjectModal project={selected} onClose={handleClose} />
    </>
  );
}

export default withPageTitle(Projects, "Projects");
