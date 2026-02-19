import BlogHeader from './BlogHeader'

function BlogDetailPage({
  language,
  setLanguage,
  onNavigate,
  slug,
  blogPageContent,
  blogPosts,
}) {
  const t = blogPageContent[language]
  const post = blogPosts.find((item) => item.slug === slug)

  if (!post) {
    return (
      <main className="min-h-screen bg-slate-950 px-5 py-8 pb-28 text-slate-100 md:px-10 md:pb-8 md:pt-18">
        <BlogHeader
          language={language}
          setLanguage={setLanguage}
          onNavigate={onNavigate}
          backHome={t.backHome}
        />
        <section className="mx-auto mt-8 max-w-4xl rounded-3xl border border-cyan-400/30 bg-slate-900 p-8 text-center shadow-sm">
          <p className="text-lg text-slate-300">{t.notFound}</p>
          <button
            className="mt-4 rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950"
            onClick={() => onNavigate('/blog')}
            type="button"
          >
            {t.backToBlog}
          </button>
        </section>
      </main>
    )
  }

  const localized = post[language]

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 pb-28 text-slate-100 md:pb-0 md:pt-18">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <BlogHeader
        language={language}
        setLanguage={setLanguage}
        onNavigate={onNavigate}
        backHome={t.backHome}
      />

      <section className="lazy-section mx-auto max-w-4xl px-5 pb-10 pt-8 md:px-10">
        <button
          className="rounded-full border border-cyan-400/30 bg-slate-900 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
          onClick={() => onNavigate('/blog')}
          type="button"
        >
          {t.backToBlog}
        </button>
        <article className="mt-4 rounded-4xl border border-cyan-400/30 bg-slate-900/95 p-6 shadow-sm md:p-10">
          <img
            src={post.image}
            alt={localized.title}
            className="h-64 w-full rounded-2xl object-cover md:h-80"
            loading="eager"
            decoding="async"
          />
          <p className="mt-5 text-xs text-slate-500">
            {localized.date} • {localized.author}
          </p>
          <h1 className="mt-2 text-3xl text-cyan-100 md:text-5xl">{localized.title}</h1>
          <p className="mt-3 text-base text-slate-300">{localized.excerpt}</p>
          <div className="mt-6 space-y-4">
            {localized.body.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-slate-300 md:text-base">
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </section>
    </main>
  )
}

export default BlogDetailPage
