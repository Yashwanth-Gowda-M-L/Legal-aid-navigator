const PageHeader = ({ eyebrow, title, description }) => (
  <section className="bg-ink text-white">
    <div className="container-shell py-12 md:py-16">
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-teal">{eyebrow}</p>
      ) : null}
      <h1 className="max-w-3xl text-3xl font-bold md:text-5xl">{title}</h1>
      {description ? <p className="mt-4 max-w-3xl text-base text-slate-200 md:text-lg">{description}</p> : null}
    </div>
  </section>
);

export default PageHeader;
