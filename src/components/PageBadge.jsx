// The little tilted tarot card + title at the top of each section.
export default function PageBadge({ art, alt, eyebrow, title }) {
  return (
    <div className="mb-8 flex items-center gap-6">
      {art && <img src={art} alt={alt} className="aspect-[5/6] w-18 -rotate-4 rounded-xl border-2 border-accent object-cover sm:w-23" />}
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="text-3xl font-bold">{title}</h1>
      </div>
    </div>
  );
}
