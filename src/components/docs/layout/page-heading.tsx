export function PageHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <>
      <h1 className="page-title">{title}</h1>
      {description && <p className="page-description">{description}</p>}
    </>
  );
}
