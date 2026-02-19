import { FiGlobe } from 'react-icons/fi'

function LanguageSwitch({ language, setLanguage }) {
  return (
    <div className="rounded-full border border-cyan-400/30 bg-slate-900/70 p-1">
      <button
        className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-slate-300 md:hidden"
        onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
        type="button"
        aria-label="Change language"
      >
        <FiGlobe className="size-4" />
        <span className="text-[10px] uppercase">{language}</span>
      </button>
      <button
        className={`hidden rounded-full px-2 py-1 md:inline ${language === 'id' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300'}`}
        onClick={() => setLanguage('id')}
        type="button"
      >
        ID
      </button>
      <button
        className={`hidden rounded-full px-2 py-1 md:inline ${language === 'en' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300'}`}
        onClick={() => setLanguage('en')}
        type="button"
      >
        EN
      </button>
    </div>
  )
}

export default LanguageSwitch
