export default function CodeExcerpt({
  caption,
  code,
  annotations,
}: {
  caption: string;
  code: string;
  annotations: { label: string; text: string }[];
}) {
  return (
    <figure className="code-excerpt">
      <figcaption>{caption}</figcaption>
      <pre>
        <code>{code}</code>
      </pre>
      <ol className="code-notes">
        {annotations.map((item) => (
          <li key={item.label}>
            <strong>{item.label}</strong>
            <span>{item.text}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
