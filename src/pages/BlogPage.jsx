import BlogHeader from './BlogHeader'

function BlogPage({
  language,
  setLanguage,
  onNavigate,
  randomImages,
  blogPageContent,
  blogPosts,
}) {
  const t = blogPageContent[language]

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 pb-28 text-slate-100 md:pb-0 md:pt-18">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <BlogHeader
        language={language}
        setLanguage={setLanguage}
        onNavigate={onNavigate}
        backHome={t.backHome}
      />

      <section className="mx-auto max-w-6xl px-5 pb-10 pt-8 md:px-10">
        <div className="rounded-4xl border border-cyan-400/30 bg-slate-900/90 p-6 shadow-sm md:p-10">
          <p className="text-sm font-semibold tracking-[0.16em] text-cyan-300">BLOG</p>
          <h1 className="mt-2 text-4xl text-cyan-100 md:text-6xl">{t.title}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 md:text-base">
            {t.subtitle}
          </p>
        </div>
      </section>

      <section className="lazy-section mx-auto max-w-6xl px-5 pb-12 md:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          {blogPosts.map((post, index) => {
            const localized = post[language]
            return (
              <article key={post.slug} className="rounded-3xl border border-cyan-400/30 bg-slate-900/90 p-5 shadow-sm">
                <img
                  src={randomImages[index % randomImages.length]}
                  alt={localized.title}
                  className="h-44 w-full rounded-2xl object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <p className="mt-4 text-xs text-slate-500">
                  {localized.date} • {localized.author}
                </p>
                <h2 className="mt-2 text-2xl text-cyan-100">{localized.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{localized.excerpt}</p>
                <button
                  className="mt-4 rounded-full bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300 cursor-pointer"
                  onClick={() => onNavigate(`/blog/${post.slug}`)}
                  type="button"
                >
                  {t.readMore}
                </button>
              </article>
            )
          })}
        </div>
      </section>

      <section className="lazy-section mx-auto max-w-6xl px-5 pb-24 md:px-10">
        <article className="rounded-4xl border border-cyan-400/30 bg-linear-to-r from-cyan-900/50 to-fuchsia-900/40 p-6 md:p-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-amber-300">{t.featuredLabel}</p>
          <h2 className="mt-2 text-3xl text-cyan-100 md:text-4xl">{blogPosts[0][language].title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-200 md:text-base">
            {blogPosts[0][language].excerpt}
          </p>
        </article>
      </section>
    </main>
  )
}

export default BlogPage
