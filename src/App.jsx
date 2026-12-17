import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { marked } from 'marked'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCheck,
  ChevronDown,
  CircleCheck,
  Eye,
  EyeOff,
  ListFilter,
} from 'lucide-react'
import { categories, questions, tracks } from './data'
import { uiText } from './i18n'
import './App.css'

const STORAGE_PREFIX = 'interview-prep:v1'
const LANG_KEY = `${STORAGE_PREFIX}:lang`
const MASTERED_KEY = `${STORAGE_PREFIX}:mastered`
const TRACK_KEY = `${STORAGE_PREFIX}:track`

marked.setOptions({ gfm: true, breaks: false })

function loadLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    return saved === 'zh' || saved === 'en' ? saved : 'en'
  } catch {
    return 'en'
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang)
  } catch {
    // Ignore if the browser disables localStorage
  }
}

function loadTrack() {
  try {
    const saved = localStorage.getItem(TRACK_KEY)
    const normalized = saved === 'general' ? 'hr' : saved
    return tracks.some((track) => track.id === normalized) ? normalized : 'all'
  } catch {
    return 'all'
  }
}

function saveTrack(track) {
  try {
    localStorage.setItem(TRACK_KEY, track)
  } catch {
    // Ignore if the browser disables localStorage
  }
}

function loadMastered() {
  try {
    const raw = localStorage.getItem(MASTERED_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return new Set(Array.isArray(parsed) ? parsed : [])
  } catch {
    return new Set()
  }
}

function useDismiss(open, setOpen) {
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return

    function handlePointerDown(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false)
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, setOpen])

  return ref
}

function QuestionMenu({ items, currentIndex, label, lang, mastered, onSelect }) {
  const [open, setOpen] = useState(false)
  const menuRef = useDismiss(open, setOpen)

  return (
    <div className="question-menu" ref={menuRef}>
      <button
        type="button"
        className="menu-button"
        aria-label={`${label} ${currentIndex + 1} / ${items.length}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="menu-count">
          {currentIndex + 1} / {items.length}
        </span>
        <ChevronDown size={15} aria-hidden="true" />
      </button>

      {open && (
        <ul className="menu-list">
          {categories.map((category) => {
            const group = items
              .map((item, index) => ({ item, index }))
              .filter(({ item }) => item.category === category.id)

            if (group.length === 0) return null

            return (
              <li key={category.id}>
                <div className="menu-category">{category.title[lang]}</div>
                <ul className="menu-group">
                  {group.map(({ item, index }) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={`menu-item${
                          index === currentIndex ? ' active' : ''
                        }`}
                        onClick={() => {
                          onSelect(index)
                          setOpen(false)
                        }}
                      >
                        <span className="menu-number">{index + 1}</span>
                        <span className="menu-title">{item.q[lang]}</span>
                        {mastered.has(item.id) && (
                          <Check
                            size={14}
                            className="menu-check"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function TrackMenu({ value, onChange, lang }) {
  const [open, setOpen] = useState(false)
  const menuRef = useDismiss(open, setOpen)
  const active = tracks.find((track) => track.id === value) ?? tracks[0]

  return (
    <div className="track-menu" ref={menuRef}>
      <button
        type="button"
        className="track-button"
        aria-expanded={open}
        aria-haspopup="true"
        style={{ color: active.color }}
        onClick={() => setOpen((current) => !current)}
      >
        <ListFilter size={14} aria-hidden="true" />
        <span>{active.title[lang]}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>

      {open && (
        <ul className="track-list">
          {tracks.map((track) => {
            const count =
              track.id === 'all'
                ? questions.length
                : questions.filter((item) => item.track === track.id).length
            return (
              <li key={track.id}>
                <button
                  type="button"
                  className={`track-item${
                    track.id === value ? ' active' : ''
                  }`}
                  onClick={() => {
                    onChange(track.id)
                    setOpen(false)
                  }}
                >
                  <span className="track-name">
                    <span
                      className="track-dot"
                      style={{ backgroundColor: track.color }}
                    />
                    {track.title[lang]}
                  </span>
                  <span className="track-count">{count}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState(loadLang)
  const [track, setTrack] = useState(loadTrack)
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [mastered, setMastered] = useState(loadMastered)
  const answerRef = useRef(null)

  const t = uiText[lang]
  const trackQuestions = useMemo(
    () =>
      track === 'all'
        ? questions
        : questions.filter((item) => item.track === track),
    [track],
  )
  const currentIndex = Math.min(index, trackQuestions.length - 1)
  const item = trackQuestions[currentIndex]
  const category = categories.find((entry) => entry.id === item.category)
  const itemTrack = tracks.find((entry) => entry.id === item.track) ?? tracks[0]
  const isMastered = mastered.has(item.id)
  const masteredCount = trackQuestions.filter((q) => mastered.has(q.id)).length

  const answerHtml = useMemo(
    () => (revealed ? marked.parse(item.a[lang]) : ''),
    [revealed, item, lang],
  )

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title = uiText[lang].docTitle
  }, [lang])

  useEffect(() => {
    try {
      localStorage.setItem(MASTERED_KEY, JSON.stringify([...mastered]))
    } catch {
      // Ignore
    }
  }, [mastered])

  // On mobile, bring the revealed answer into view
  useEffect(() => {
    if (revealed && answerRef.current) {
      answerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [revealed])

  const goTo = useCallback(
    (nextIndex) => {
      if (nextIndex < 0 || nextIndex >= trackQuestions.length) return
      setIndex(nextIndex)
      setRevealed(false)
      window.scrollTo({ top: 0 })
    },
    [trackQuestions.length],
  )

  useEffect(() => {
    function handleKey(event) {
      if (
        event.target instanceof HTMLElement &&
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)
      ) {
        return
      }
      if (event.key === 'ArrowLeft' && currentIndex > 0) {
        event.preventDefault()
        goTo(currentIndex - 1)
      } else if (
        event.key === 'ArrowRight' &&
        currentIndex < trackQuestions.length - 1
      ) {
        event.preventDefault()
        goTo(currentIndex + 1)
      } else if (
        event.key === ' ' &&
        !(event.target instanceof HTMLButtonElement)
      ) {
        event.preventDefault()
        setRevealed((value) => !value)
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [currentIndex, goTo, trackQuestions.length])

  function switchLang(nextLang) {
    if (nextLang === lang) return
    setLang(nextLang)
    saveLang(nextLang)
  }

  function switchTrack(nextTrack) {
    if (nextTrack === track) return
    setTrack(nextTrack)
    saveTrack(nextTrack)
    setIndex(0)
    setRevealed(false)
    window.scrollTo({ top: 0 })
  }

  function toggleReveal() {
    setRevealed((value) => !value)
  }

  function toggleMastered() {
    setMastered((prev) => {
      const next = new Set(prev)
      if (next.has(item.id)) next.delete(item.id)
      else next.add(item.id)
      return next
    })
  }

  return (
    <div className="app">
      <div className="layout">
        <header className="topbar">
          <div className="topbar-left">
            <QuestionMenu
              items={trackQuestions}
              currentIndex={currentIndex}
              label={t.question}
              lang={lang}
              mastered={mastered}
              onSelect={goTo}
            />
            <TrackMenu value={track} onChange={switchTrack} lang={lang} />
          </div>
          <div className="topbar-right">
            <div className="lang-switch" role="group" aria-label="Language">
              <button
                type="button"
                className={lang === 'en' ? 'active' : ''}
                aria-pressed={lang === 'en'}
                onClick={() => switchLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === 'zh' ? 'active' : ''}
                aria-pressed={lang === 'zh'}
                onClick={() => switchLang('zh')}
              >
                中文
              </button>
            </div>
          </div>
        </header>

        <main className="content">
          <div className="question-meta">
            <span
              className="category-label"
              style={{ color: itemTrack.color }}
            >
              {category.title[lang]}
            </span>
            <span className="mastered-count" title={t.masteredShort}>
              <CircleCheck size={14} aria-hidden="true" />
              {masteredCount} / {trackQuestions.length}
            </span>
          </div>

          <h1 className="question-title">{item.q[lang]}</h1>
          <p className="question-hint">{t.hint}</p>

          <div className="actions">
            <button type="button" className="primary-btn" onClick={toggleReveal}>
              {revealed ? (
                <EyeOff size={17} aria-hidden="true" />
              ) : (
                <Eye size={17} aria-hidden="true" />
              )}
              {revealed ? t.hide : t.show}
            </button>
            <button
              type="button"
              className={`secondary-btn${isMastered ? ' is-mastered' : ''}`}
              onClick={toggleMastered}
            >
              {isMastered ? (
                <CheckCheck size={17} aria-hidden="true" />
              ) : (
                <Check size={17} aria-hidden="true" />
              )}
              {isMastered ? t.mastered : t.markMastered}
            </button>
          </div>

          <section
            className="answer-section"
            ref={answerRef}
            aria-label={lang === 'zh' ? '参考答案' : 'Reference answer'}
          >
            {revealed ? (
              <>
                <div className="answer-heading">
                  <BookOpen
                    size={15}
                    aria-hidden="true"
                    style={{ color: itemTrack.color }}
                  />
                  {t.answer}
                </div>
                <article
                  className="answer-content"
                  dangerouslySetInnerHTML={{ __html: answerHtml }}
                />
              </>
            ) : (
              <div className="answer-empty">
                <EyeOff size={22} aria-hidden="true" />
                <p>{t.emptyTitle}</p>
                <span>{t.emptyHint}</span>
              </div>
            )}
          </section>
        </main>

        <nav className="bottom-nav" aria-label="Question navigation">
          <button
            type="button"
            className="nav-btn"
            disabled={currentIndex === 0}
            onClick={() => goTo(currentIndex - 1)}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {t.prev}
          </button>
          <button
            type="button"
            className="nav-btn next"
            disabled={currentIndex === trackQuestions.length - 1}
            onClick={() => goTo(currentIndex + 1)}
          >
            {t.next}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </nav>
      </div>
    </div>
  )
}
