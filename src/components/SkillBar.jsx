export default function SkillBar({ name, label, level }) {
  return (
    <div className="my-4">
      <div className="mb-1.5 flex justify-between gap-3 font-mono text-sm">
        <span>{name}</span>
        <span className="whitespace-nowrap text-mist">{label}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-mist/20" role="img" aria-label={`${name}: ${label}`}>
        <div
          className="h-full animate-[grow_1.3s_ease-out] rounded-full bg-linear-to-r from-accent-2 to-accent"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}
