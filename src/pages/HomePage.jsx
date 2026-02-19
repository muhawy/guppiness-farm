import { useEffect, useState } from 'react'
import { FiBookOpen, FiGrid, FiList, FiPhone } from 'react-icons/fi'
import { SiInstagram, SiTiktok, SiWhatsapp } from 'react-icons/si'
import homeContent from '../content/home-content.json'
import LanguageSwitch from '../components/LanguageSwitch'

function HomePage({ language, setLanguage, randomImages, onNavigate }) {
  const t = homeContent[language]
  const stats = ['100+', '98%', '24hr', '5+']
  const [activeSection, setActiveSection] = useState('features')

  useEffect(() => {
    const sections = ['features', 'process', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (mostVisible?.target?.id) setActiveSection(mostVisible.target.id)
      },
      { rootMargin: '-20% 0px -40% 0px', threshold: [0.2, 0.4, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const navItemClass = (isActive) =>
    `rounded-full p-2.5 transition md:px-3 md:py-2 ${
      isActive ? 'bg-cyan-400/25 text-cyan-100' : 'hover:bg-cyan-500/20'
    }`

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 pb-28 text-slate-100 md:pb-0">
      <div className="hero-glow pointer-events-none absolute inset-0" />

      <header className="fixed inset-x-0 bottom-3 z-20 mx-auto w-[min(94%,72rem)] reveal rounded-3xl border border-cyan-400/40 bg-slate-900/85 px-3 py-3 shadow-sm backdrop-blur md:fixed md:top-3 md:bottom-auto md:left-1/2 md:-translate-x-1/2 md:inset-x-auto md:rounded-full md:px-6 md:py-2">
        <nav className="flex items-center justify-center md:justify-between">
          <a href="/" className="hidden items-center gap-2 text-xl tracking-[0.16em] text-cyan-300 md:flex">
            <img src="/logo.png" alt="Guppiness Farm logo" className="h-9 w-9 rounded-full object-cover" />
            <span>Guppiness Fish Farm</span>
          </a>
          <div className="flex w-full items-center justify-between gap-1 text-xs font-semibold text-slate-300 md:w-auto md:gap-4 md:text-sm">
            <LanguageSwitch language={language} setLanguage={setLanguage} />
            <a className={navItemClass(activeSection === 'features')} href="#features" aria-label={t.navFeatures}>
              <FiGrid className="size-4 md:hidden" />
              <span className="hidden md:inline">{t.navFeatures}</span>
            </a>
            <a className={navItemClass(activeSection === 'process')} href="#process" aria-label={t.navProcess}>
              <FiList className="size-4 md:hidden" />
              <span className="hidden md:inline">{t.navProcess}</span>
            </a>
            <a className={navItemClass(activeSection === 'contact')} href="#contact" aria-label={t.navContact}>
              <FiPhone className="size-4 md:hidden" />
              <span className="hidden md:inline">{t.navContact}</span>
            </a>
            <button
              className={`${navItemClass(false)} cursor-pointer`}
              onClick={() => onNavigate('/blog')}
              type="button"
              aria-label={t.navBlog}
            >
              <FiBookOpen className="size-4 md:hidden" />
              <span className="hidden md:inline">{t.navBlog}</span>
            </button>
            <a
              className="hidden rounded-full bg-amber-300 px-4 py-2 text-slate-900 transition hover:bg-amber-200 md:inline-block"
              href="#contact"
            >
              {t.reserveNow}
            </a>
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-5 pb-14 pt-7 md:px-10 md:pb-24 md:pt-12">
        <div className="mt-6 grid gap-8 md:mt-10 md:grid-cols-2 md:items-center">
          <div className="reveal reveal-delay-1">
            <p className="inline-block rounded-full border border-emerald-400/60 bg-emerald-500/20 px-3 py-1 text-xs tracking-[0.12em] text-emerald-200">
              {t.badge}
            </p>
            <h1 className="mt-4 text-4xl leading-[0.92] text-balance text-cyan-100 sm:text-5xl md:text-7xl">
              {t.heroTitleTop}
              <span className="block text-orange-500">{t.heroTitleBottom}</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
              {t.heroDescription}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#features"
                className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300"
              >
                {t.viewStock}
              </a>
              <a
                href="#contact"
                className="rounded-full border border-cyan-400/30 bg-slate-900 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
              >
                {t.farmTour}
              </a>
            </div>
          </div>

          <div className="reveal reveal-delay-2 relative rounded-4xl border border-cyan-400/30 bg-slate-900/80 p-5 shadow-sm backdrop-blur md:p-8">
            <div className="absolute -top-3 right-6 rounded-full bg-amber-300 px-4 py-1 text-xs font-semibold text-slate-900">
              {t.newBatch}
            </div>
            <img
              className="h-40 w-full rounded-2xl object-cover sm:h-52"
              src={randomImages[0]}
              alt="Colorful guppy fish in aquarium"
              loading="lazy"
              decoding="async"
              fetchPriority="high"
            />
            <p className="text-sm text-slate-500">{t.featuredStrain}</p>
            <h2 className="mt-2 text-3xl text-cyan-300 md:text-4xl">{t.featuredName}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{t.featuredDescription}</p>
            <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
              {stats.map((value, index) => (
                <div key={t.statsLabels[index]} className="rounded-2xl border border-cyan-400/20 bg-slate-900 p-4">
                  <p className="text-xl text-cyan-300">{value}</p>
                  <p className="mt-1 text-xs tracking-wide text-slate-500">{t.statsLabels[index]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="lazy-section scroll-mt-28 mx-auto max-w-6xl px-5 pb-12 md:px-10 md:pb-20">
        <div className="reveal reveal-delay-2 grid gap-4 md:grid-cols-3">
          {t.features.map((feature) => (
            <article key={feature.title} className="rounded-3xl border border-cyan-400/30 bg-slate-900/85 p-6 shadow-sm backdrop-blur">
              <h3 className="text-xl text-cyan-300">{feature.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lazy-section mx-auto max-w-6xl px-5 pb-12 md:px-10">
        <div className="reveal reveal-delay-2 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {randomImages.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`Guppy fish showcase ${index + 1}`}
              className="h-48 w-full rounded-3xl border border-cyan-400/30 object-cover shadow-sm sm:h-52"
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </section>

      <section id="process" className="lazy-section scroll-mt-28 mx-auto max-w-6xl px-5 pb-16 md:px-10 md:pb-20">
        <div className="reveal reveal-delay-3 rounded-4xl border border-cyan-400/30 bg-linear-to-r from-cyan-900/50 to-fuchsia-900/40 p-7 md:p-10">
          <h2 className="text-3xl text-cyan-100 md:text-4xl">{t.processTitle}</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {t.steps.map((step, index) => (
              <div key={step} className="rounded-2xl border border-white/70 bg-slate-900/80 p-4">
                <p className="text-xs text-orange-500">Step {index + 1}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="lazy-section scroll-mt-28 mx-auto max-w-6xl px-5 pb-24 md:px-10 md:pb-28">
        <div className="reveal reveal-delay-3 rounded-4xl border border-emerald-400/40 bg-slate-900/90 p-7 shadow-sm md:p-10">
          <h2 className="text-3xl text-emerald-300 md:text-4xl">{t.contactTitle}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
            {t.contactDescription}
          </p>
          <div className="mt-6 grid gap-3 text-sm md:grid-cols-3">
            <a className="rounded-2xl border border-emerald-100 bg-emerald-500/20 p-4" href="mailto:hello@guppiness.farm">
              guppiness.farm@gmail.com
            </a>
            <a
              className="rounded-2xl border border-cyan-400/20 bg-slate-900/70 p-4"
              target="_blank"
              rel="noreferrer"
            >
              Phone: +62 851 7444 2709
            </a>
            <p className="rounded-2xl border border-amber-100 bg-amber-500/20 p-4">{t.workingHours}</p>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <a
              href="https://wa.me/6285174442709"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="rounded-full border border-cyan-400/30 bg-slate-900 p-3 text-emerald-300 transition hover:bg-cyan-500/20"
            >
              <SiWhatsapp className="size-5" />
            </a>
            <a
              href="https://www.instagram.com/guppiness.id?igsh=MTBzczRjcnIxam1idg=="
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="rounded-full border border-cyan-400/30 bg-slate-900 p-3 text-pink-300 transition hover:bg-cyan-500/20"
            >
              <SiInstagram className="size-5" />
            </a>
            <a
              href="https://www.tiktok.com/@guppiness.id?_r=1&_t=ZS-942de3tpEiy"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="rounded-full border border-cyan-400/30 bg-slate-900 p-3 text-cyan-200 transition hover:bg-cyan-500/20"
            >
              <SiTiktok className="size-5" />
            </a>
            {/* <a
              href="https://shopee.co.id"
              target="_blank"
              rel="noreferrer"
              aria-label="Shopee"
              className="rounded-full border border-cyan-400/30 bg-slate-900 p-3 text-orange-300 transition hover:bg-cyan-500/20"
            >
              <SiShopee className="size-5" />
            </a> */}
          </div>
        </div>
      </section>
    </main>
  )
}

export default HomePage
