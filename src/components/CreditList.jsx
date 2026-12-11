// Renders one project's credits. Used by the project modal and the Credits page.
export default function CreditList({ items }) {
  return (
    <ul className="divide-y divide-dashed divide-mist/30 text-sm">
      {items.map(({ what, by, url }) => (
        <li key={what} className="py-2 wrap-anywhere">
          <span className="font-mono text-xs uppercase text-accent-2">{what}</span>
          <span className="block text-mist">
            {by}
            {url && (
              <>
                {" · "}
                <a href={url} target="_blank" rel="noreferrer">source</a>
              </>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
