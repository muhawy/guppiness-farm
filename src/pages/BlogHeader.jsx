import { FiHome } from 'react-icons/fi'
import LanguageSwitch from '../components/LanguageSwitch'

function BlogHeader({ language, setLanguage, onNavigate, backHome }) {

  return (
    <header className="fixed inset-x-0 bottom-3 z-20 mx-auto w-[min(94%,72rem)] rounded-3xl border border-cyan-400/40 bg-slate-900/85 px-3 py-3 shadow-sm backdrop-blur md:fixed md:top-3 md:bottom-auto md:left-1/2 md:-translate-x-1/2 md:inset-x-auto md:rounded-full md:px-6 md:py-2">
      <nav className="flex items-center justify-center md:justify-between">
        <a
          href="/"
          className="hidden items-center gap-2 text-xl tracking-[0.16em] text-cyan-300 md:flex"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/')
          }}
        >
          <img src="/logo.png" alt="Guppiness Farm logo" className="h-9 w-9 rounded-full object-cover" />
          <span>Guppiness Fish Farm</span>
        </a>
        <div className="flex w-full items-center justify-between text-xs font-semibold text-slate-300 md:w-auto md:gap-2 md:text-sm">
          <LanguageSwitch language={language} setLanguage={setLanguage} />
          <button
            className="rounded-full border border-cyan-400/30 bg-slate-900 p-2.5 transition hover:bg-cyan-500/20 md:px-3 md:py-2 cursor-pointer"
            onClick={() => onNavigate('/')}
            type="button"
            aria-label={backHome}
          >
            <FiHome className="size-4 md:hidden" />
            <span className="hidden md:inline">{backHome}</span>
          </button>
        </div>
      </nav>
    </header>
  )
}

export default BlogHeader
