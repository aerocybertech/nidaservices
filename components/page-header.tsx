export function PageHeader({
  eyebrow,
  title,
  lede,
  image = "/media/gallery-1.webp",
}: {
  eyebrow: string;
  title: string;
  lede: string;
  image?: string;
}) {
  return (
    <header className="page-header">
      <div className="wrap">
        <div className="page-header-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lede">{lede}</p>
        </div>
        <img className="page-header-photo" src={image} alt="" />
      </div>
    </header>
  );
}
