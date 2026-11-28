import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Check, Globe, Heart, Minus, Plus, ShoppingBag, X } from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n.ts'

type ColorId = 'butter' | 'ink' | 'sand' | 'terracotta' | 'sky'

type Palette = { main: string; dark: string; light: string; soft: string }
const PALETTES: Record<ColorId, Palette> = {
  butter: { main: '#e9c96a', dark: '#c9a44a', light: '#f6e7b8', soft: '#fbf3d9' },
  ink: { main: '#2b3242', dark: '#1a1f2b', light: '#5a6478', soft: '#e8eaf0' },
  sand: { main: '#c9b18c', dark: '#a68d68', light: '#e6d7b8', soft: '#f3ead9' },
  terracotta: { main: '#c06b4a', dark: '#9c4f33', light: '#e0a586', soft: '#f6ddd2' },
  sky: { main: '#a8c8d8', dark: '#7ba3b8', light: '#d6e6ee', soft: '#e9f2f6' },
}

type Look = { id: number; num: string; color: ColorId; price: number; key: string }
const LOOKS: Look[] = [
  { id: 1, num: '01', color: 'sand', price: 630, key: 'look1' },
  { id: 2, num: '02', color: 'sky', price: 590, key: 'look2' },
  { id: 3, num: '03', color: 'butter', price: 580, key: 'look3' },
  { id: 4, num: '04', color: 'ink', price: 690, key: 'look4' },
  { id: 5, num: '05', color: 'terracotta', price: 610, key: 'look5' },
]
const COLOR_ORDER: ColorId[] = ['butter', 'ink', 'sand', 'terracotta', 'sky']

type BagItem = { lookId: number; qty: number }

function loadBag(): BagItem[] {
  try {
    const raw = localStorage.getItem('solene-wardrobe-bag')
    if (!raw) return []
    const parsed = JSON.parse(raw) as BagItem[]
    return Array.isArray(parsed) ? parsed.filter((i) => LOOKS.some((l) => l.id === i.lookId) && i.qty > 0) : []
  } catch { return [] }
}
function loadLook(): number {
  try {
    const raw = Number(localStorage.getItem('solene-wardrobe-look'))
    return LOOKS.some((l) => l.id === raw) ? raw : 1
  } catch { return 1 }
}

function ModelFigure({ palette, dressed, skirt }: { palette: Palette; dressed: number; skirt: boolean }) {
  return (
    <svg viewBox="0 0 320 520" className="h-[420px] w-auto sm:h-[480px]" role="img" aria-label="Model wearing the selected look">
      <ellipse cx="160" cy="492" rx="95" ry="12" fill="#e3d5ba" />
      {/* hair + head */}
      <circle cx="160" cy="62" r="16" fill="#2e2118" />
      <circle cx="160" cy="66" r="26" fill="#e9c9a4" />
      <path d="M134 62 Q136 30 160 30 Q184 30 186 62 Q178 44 160 44 Q142 44 134 62 Z" fill="#2e2118" />
      <circle cx="160" cy="34" r="9" fill="#2e2118" />
      {/* neck + arms (skin) */}
      <path d="M152 90 L152 108 L168 108 L168 90 Z" fill="#e9c9a4" />
      <path d="M112 132 Q96 200 100 268 L112 268 Q110 200 122 140 Z" fill="#e9c9a4" />
      <path d="M208 132 Q224 200 220 268 L208 268 Q210 200 198 140 Z" fill="#e9c9a4" />
      {/* torso base */}
      <path d="M122 118 Q160 104 198 118 L192 258 L128 258 Z" fill="#e9c9a4" />
      {/* piece 3 — top / camisole (centre panel, seen between blazer panels) */}
      {dressed >= 3 && (
        <g className="piece-pop">
          <path d="M142 118 L178 118 L176 258 L144 258 Z" fill={palette.light} stroke={palette.dark} strokeWidth="1.5" />
          <path d="M142 118 L160 132 L178 118" fill="none" stroke={palette.dark} strokeWidth="1.5" />
        </g>
      )}
      {/* piece 1 — blazer (two open panels) */}
      {dressed >= 1 && (
        <g className="piece-pop">
          <path d="M122 118 Q138 108 148 116 L142 258 L122 256 Q114 180 122 118 Z" fill={palette.main} stroke={palette.dark} strokeWidth="1.5" />
          <path d="M198 118 Q182 108 172 116 L178 258 L198 256 Q206 180 198 118 Z" fill={palette.main} stroke={palette.dark} strokeWidth="1.5" />
          <path d="M148 116 L160 142 L142 128 Z" fill={palette.dark} opacity="0.55" />
          <path d="M172 116 L160 142 L178 128 Z" fill={palette.dark} opacity="0.55" />
          <circle cx="160" cy="180" r="3" fill={palette.dark} />
          <circle cx="160" cy="212" r="3" fill={palette.dark} />
        </g>
      )}
      {/* piece 2 — trousers or skirt */}
      {dressed >= 2 && (
        <g className="piece-pop">
          {skirt ? (
            <path d="M128 252 L192 252 L208 420 Q160 432 112 420 Z" fill={palette.dark} stroke={palette.main} strokeWidth="1.5" />
          ) : (
            <path d="M128 252 L192 252 L196 462 L168 462 L160 300 L152 462 L124 462 Z" fill={palette.dark} stroke={palette.main} strokeWidth="1.5" />
          )}
          <path d="M128 252 L192 252 L192 262 L128 262 Z" fill={palette.main} />
        </g>
      )}
      {/* shoes */}
      <path d="M126 462 L152 462 L152 474 Q138 478 124 474 Z" fill="#1c1a17" />
      <path d="M168 462 L194 462 L196 474 Q182 478 168 474 Z" fill="#1c1a17" />
    </svg>
  )
}

function MiniOutfit({ palette, skirt }: { palette: Palette; skirt: boolean }) {
  return (
    <svg viewBox="0 0 120 150" className="h-36 w-auto" aria-hidden="true">
      <circle cx="60" cy="18" r="11" fill="#e9c9a4" />
      <path d="M48 14 Q50 2 60 2 Q70 2 72 14 Q66 7 60 7 Q54 7 48 14 Z" fill="#2e2118" />
      <path d="M44 34 L76 34 L74 78 L46 78 Z" fill={palette.light} stroke={palette.dark} strokeWidth="1" />
      <path d="M44 34 L56 38 L52 78 L40 76 Z" fill={palette.main} stroke={palette.dark} strokeWidth="1" />
      <path d="M76 34 L64 38 L68 78 L80 76 Z" fill={palette.main} stroke={palette.dark} strokeWidth="1" />
      {skirt ? (
        <path d="M46 76 L74 76 L82 128 Q60 132 38 128 Z" fill={palette.dark} />
      ) : (
        <path d="M46 76 L74 76 L76 132 L64 132 L60 96 L56 132 L44 132 Z" fill={palette.dark} />
      )}
    </svg>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const [selectedId, setSelectedId] = useState<number>(() => loadLook())
  const [dressing, setDressing] = useState(true)
  const [dressedCount, setDressedCount] = useState(0)
  const [dressKey, setDressKey] = useState(0)
  const [bag, setBag] = useState<BagItem[]>(() => loadBag())
  const [bagOpen, setBagOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)
  const [favs, setFavs] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem('solene-wardrobe-favs') || '[]') as number[] } catch { return [] }
  })
  const [addedFlash, setAddedFlash] = useState<number | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [newsEmail, setNewsEmail] = useState('')
  const [newsMsg, setNewsMsg] = useState('')
  const [coName, setCoName] = useState('')
  const [coEmail, setCoEmail] = useState('')
  const [coAddress, setCoAddress] = useState('')
  const [coError, setCoError] = useState('')
  const timers = useRef<number[]>([])

  const look = LOOKS.find((l) => l.id === selectedId) ?? LOOKS[0]
  const palette = PALETTES[look.color]
  const bagCount = bag.reduce((s, i) => s + i.qty, 0)
  const subtotal = bag.reduce((s, i) => s + (LOOKS.find((l) => l.id === i.lookId)?.price ?? 0) * i.qty, 0)
  const pieces = useMemo(() => [1, 2, 3].map((n) => t(`sets.${look.key}.piece${n}`)), [t, look.key])

  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang])
  useEffect(() => { try { localStorage.setItem('solene-wardrobe-lang', lang) } catch { /* ignore */ } }, [lang])
  useEffect(() => { try { localStorage.setItem('solene-wardrobe-bag', JSON.stringify(bag)) } catch { /* ignore */ } }, [bag])
  useEffect(() => { try { localStorage.setItem('solene-wardrobe-look', String(selectedId)) } catch { /* ignore */ } }, [selectedId])
  useEffect(() => { try { localStorage.setItem('solene-wardrobe-favs', JSON.stringify(favs)) } catch { /* ignore */ } }, [favs])

  // Dressing sequence: pieces fly in one by one, staggered
  useEffect(() => {
    timers.current.forEach((id) => window.clearTimeout(id))
    setDressing(true)
    setDressedCount(0)
    setDressKey((k) => k + 1)
    timers.current = [
      window.setTimeout(() => setDressedCount(1), 380),
      window.setTimeout(() => setDressedCount(2), 830),
      window.setTimeout(() => setDressedCount(3), 1280),
      window.setTimeout(() => setDressing(false), 1680),
    ]
    return () => { timers.current.forEach((id) => window.clearTimeout(id)) }
  }, [selectedId])

  function toggleLang() { setLang((l) => (l === 'en' ? 'ar' : 'en')) }
  function selectLook(id: number) { setSelectedId(id) }
  function selectColor(color: ColorId) {
    const found = LOOKS.find((l) => l.color === color)
    if (found) setSelectedId(found.id)
  }
  function stepLook(dir: 1 | -1) {
    const idx = LOOKS.findIndex((l) => l.id === selectedId)
    setSelectedId(LOOKS[(idx + dir + LOOKS.length) % LOOKS.length].id)
  }
  function addToBag(id: number) {
    setBag((b) => {
      const ex = b.find((i) => i.lookId === id)
      return ex ? b.map((i) => (i.lookId === id ? { ...i, qty: i.qty + 1 } : i)) : [...b, { lookId: id, qty: 1 }]
    })
    setAddedFlash(id)
    window.setTimeout(() => setAddedFlash(null), 1600)
  }
  function changeQty(id: number, delta: number) {
    setBag((b) => b.map((i) => (i.lookId === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i)).filter((i) => i.qty > 0))
  }
  function removeItem(id: number) { setBag((b) => b.filter((i) => i.lookId !== id)) }
  function toggleFav(id: number) { setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])) }
  function subscribe(e: React.FormEvent) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsEmail.trim())) { setNewsMsg(t('footer.invalid')); return }
    setNewsMsg(t('footer.success')); setNewsEmail('')
  }
  function placeOrder(e: React.FormEvent) {
    e.preventDefault()
    if (!coName.trim()) { setCoError(t('bag.invalidName')); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(coEmail.trim())) { setCoError(t('bag.invalidEmail')); return }
    setCoError('')
    setOrderId(`SL-2027-${Math.floor(1000 + Math.random() * 9000)}`)
    setBag([]); setCheckoutOpen(false)
  }

  const flyPieces = [
    { cls: 'fly-left', label: pieces[0] },
    { cls: 'fly-right', label: pieces[1] },
    { cls: 'fly-bottom', label: pieces[2] },
  ]

  return (
    <div className="min-h-screen bg-[#f7f1e6] text-[#1c1a17]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#d8c9ad] bg-[#f7f1e6]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="font-display text-2xl font-semibold tracking-[0.22em] sm:text-3xl">{t('app.name')}</a>
          <nav className="hidden items-center gap-6 text-sm tracking-widest uppercase md:flex">
            <a href="#studio" className="hover:underline">{t('nav.looks')}</a>
            <a href="#lookbook" className="hover:underline">{t('nav.collection')}</a>
            <a href="#story" className="hover:underline">{t('nav.story')}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setMenuOpen((v) => !v)} className="rounded-full border border-[#d8c9ad] px-3 py-1.5 text-sm md:hidden" aria-label={t('nav.menu')}>{t('nav.menu')}</button>
            <button onClick={toggleLang} className="flex items-center gap-1.5 rounded-full border border-[#d8c9ad] px-3 py-1.5 text-sm font-medium" aria-label="Switch language">
              <Globe size={16} /> {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <button onClick={() => { setBagOpen(true); setCheckoutOpen(false); setOrderId(null) }} className="relative flex items-center gap-1.5 rounded-full bg-[#1c1a17] px-4 py-2 text-sm text-[#f7f1e6]" aria-label={t('nav.bag')}>
              <ShoppingBag size={17} />
              <span className="hidden sm:inline">{t('nav.bag')}</span>
              {bagCount > 0 && <span className="absolute -top-1.5 -end-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#c06b4a] text-xs font-semibold text-white">{bagCount}</span>}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-1 border-t border-[#d8c9ad] px-4 py-2 text-sm tracking-widest uppercase md:hidden">
            <a href="#studio" onClick={() => setMenuOpen(false)} className="py-2">{t('nav.looks')}</a>
            <a href="#lookbook" onClick={() => setMenuOpen(false)} className="py-2">{t('nav.collection')}</a>
            <a href="#story" onClick={() => setMenuOpen(false)} className="py-2">{t('nav.story')}</a>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero / studio */}
        <section id="studio" className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:pt-12">
          <p className="text-center text-xs tracking-[0.3em] uppercase text-[#8a7f6d]">{t('app.demo')}</p>
          <h1 className="mt-4 text-center font-display text-5xl leading-none font-medium sm:text-7xl">
            {t('hero.title1')}<br /><em className="italic">{t('hero.title2')}</em>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-center text-base leading-relaxed text-[#5c5344]">{t('hero.sub')}</p>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.15fr]">
            {/* Left: pick a look + colours */}
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-3xl font-medium">{t('hero.pickLabel')}</h2>
                <span className="text-sm tracking-[0.25em]">{look.num} / 05 · {t('hero.counter')}</span>
              </div>
              <div className="mt-4 flex flex-col gap-2" role="listbox" aria-label={t('hero.pickLabel')}>
                {LOOKS.map((l) => (
                  <button key={l.id} onClick={() => selectLook(l.id)} className={`flex items-center justify-between rounded-xl border px-4 py-3 text-start transition ${l.id === selectedId ? 'border-[#1c1a17] bg-white/70 shadow-sm' : 'border-[#d8c9ad] bg-white/30 hover:border-[#1c1a17]'}`}>
                    <span className="flex items-center gap-3">
                      <span className="h-8 w-8 rounded-full border border-black/10" style={{ background: PALETTES[l.color].main }} />
                      <span>
                        <span className="block font-display text-xl leading-tight">{t(`sets.${l.key}.name`)}</span>
                        <span className="block text-xs tracking-widest text-[#8a7f6d] uppercase">{l.num} · 3 {t('looks.pieces')}</span>
                      </span>
                    </span>
                    <span className="font-medium">${l.price}</span>
                  </button>
                ))}
              </div>

              <h3 className="mt-8 text-xs tracking-[0.3em] uppercase text-[#8a7f6d]">{t('colors.title')}</h3>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {COLOR_ORDER.map((c) => (
                  <button key={c} onClick={() => selectColor(c)} className={`rounded-lg border px-1 py-3 text-center transition ${look.color === c ? 'border-[#1c1a17] bg-white shadow-sm' : 'border-[#d8c9ad] hover:border-[#1c1a17]'}`} aria-pressed={look.color === c}>
                    <span className="mx-auto block h-9 w-9 rounded-full border border-black/10" style={{ background: PALETTES[c].main }} />
                    <span className="mt-2 block text-[11px] font-medium tracking-wide">{t(`colors.${c}`)}</span>
                  </button>
                ))}
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={() => stepLook(-1)} className="rounded-full border border-[#d8c9ad] px-4 py-2 text-sm">← {t('ui.prev')}</button>
                <button onClick={() => stepLook(1)} className="rounded-full border border-[#d8c9ad] px-4 py-2 text-sm">{t('ui.next')} →</button>
              </div>
            </div>

            {/* Right: the model stage */}
            <div className="relative overflow-hidden rounded-3xl border border-[#d8c9ad] bg-gradient-to-b from-[#fbf6ec] to-[#eadfc8] px-4 pt-6 pb-4 text-center">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs tracking-[0.25em] uppercase text-[#8a7f6d]">{look.num} / 05 · {t('hero.counter')}</span>
                <button onClick={() => toggleFav(look.id)} className="flex items-center gap-1 rounded-full border border-[#d8c9ad] bg-white/70 px-3 py-1.5 text-xs" aria-label={favs.includes(look.id) ? t('ui.favourited') : t('ui.favourite')}>
                  <Heart size={15} weight={favs.includes(look.id) ? 'fill' : 'regular'} className={favs.includes(look.id) ? 'text-[#c06b4a]' : ''} />
                  {favs.includes(look.id) ? t('ui.favourited') : t('ui.favourite')}
                </button>
              </div>

              <div className="relative mx-auto mt-2 flex justify-center" key={dressKey}>
                <div className="absolute inset-x-0 top-0 mx-auto h-56 w-56 rounded-full opacity-60" style={{ background: palette.soft }} />
                <ModelFigure palette={palette} dressed={dressedCount} skirt={look.id === 2} />
                {/* Flying pieces — visible while dressing */}
                {dressing && flyPieces.map((p, i) => (
                  <div key={i} className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className={p.cls} style={{ animationDelay: `${i * 0.45}s` }}>
                      <span className="flex items-center gap-2 rounded-full border border-[#1c1a17]/20 bg-white px-3 py-1.5 text-xs font-medium whitespace-nowrap shadow-lg">
                        <span className="h-3 w-3 rounded-full" style={{ background: palette.main }} /> {p.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dressing progress / status */}
              <div className="mx-auto max-w-sm">
                {dressing ? (
                  <div>
                    <p className="text-sm text-[#5c5344]">{t('looks.dressing')} {dressedCount} / 3</p>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#d8c9ad]"><div className="dress-progress h-full rounded-full bg-[#1c1a17]" style={{ width: `${(dressedCount / 3) * 100}%` }} /></div>
                  </div>
                ) : (
                  <p className="fade-up flex items-center justify-center gap-1.5 text-sm text-[#5c5344]"><Check size={15} /> {t('looks.dressed')}</p>
                )}
              </div>

              {/* Set details */}
              <div className="fade-up mt-4" key={`detail-${look.id}-${dressedCount >= 3}`}>
                <h3 className="font-display text-3xl font-medium">{t(`sets.${look.key}.name`)}</h3>
                <p className="mt-1 text-sm text-[#5c5344]">{t(`sets.${look.key}.desc`)}</p>
                <p className="mt-2 text-lg font-semibold">${look.price} <span className="text-sm font-normal tracking-widest text-[#8a7f6d] uppercase">· 3 {t('looks.pieces')}</span></p>
                <p className="mt-3 text-xs tracking-[0.25em] uppercase text-[#8a7f6d]">{t('looks.piecesTitle')}</p>
                <ul className="mt-1 flex flex-wrap justify-center gap-2">
                  {pieces.map((p) => <li key={p} className="rounded-full border border-[#d8c9ad] bg-white/70 px-3 py-1 text-xs">{p}</li>)}
                </ul>
                <button onClick={() => addToBag(look.id)} className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1c1a17] px-6 py-3 text-sm font-medium text-[#f7f1e6] hover:opacity-90">
                  <ShoppingBag size={17} /> {t('looks.addToBag')} — ${look.price}
                </button>
                {addedFlash === look.id && <p className="fade-up mt-2 text-sm font-medium text-[#2e7d4f]"><Check size={14} className="inline" /> {t('looks.added')}</p>}
              </div>
            </div>
          </div>
        </section>

        {/* Lookbook grid */}
        <section id="lookbook" className="border-t border-[#d8c9ad] bg-[#efe6d3]/60 py-12">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="font-display text-4xl font-medium">{t('looks.gridTitle')}</h2>
            <p className="mt-2 text-[#5c5344]">{t('looks.gridSubtitle')}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {LOOKS.map((l) => (
                <article key={l.id} className={`overflow-hidden rounded-2xl border bg-[#f7f1e6] transition ${l.id === selectedId ? 'border-[#1c1a17] shadow-md' : 'border-[#d8c9ad]'}`}>
                  <button onClick={() => { selectLook(l.id); document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' }) }} className="block w-full" aria-label={`${t('looks.selectLook')}: ${t(`sets.${l.key}.name`)}`}>
                    <span className="flex justify-center py-4" style={{ background: PALETTES[l.color].soft }}><MiniOutfit palette={PALETTES[l.color]} skirt={l.id === 2} /></span>
                  </button>
                  <div className="p-4">
                    <p className="text-xs tracking-[0.25em] text-[#8a7f6d]">{l.num} / 05 · {t('hero.counter')}</p>
                    <h3 className="mt-1 font-display text-xl leading-tight font-medium">{t(`sets.${l.key}.name`)}</h3>
                    <p className="mt-1 text-sm">${l.price} · 3 {t('looks.pieces')}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <button onClick={() => selectLook(l.id)} className="flex-1 rounded-full bg-[#1c1a17] px-3 py-2 text-xs font-medium text-[#f7f1e6]">{t('looks.selectLook')}</button>
                      <button onClick={() => toggleFav(l.id)} className="rounded-full border border-[#d8c9ad] p-2" aria-label={t('ui.favourite')}>
                        <Heart size={16} weight={favs.includes(l.id) ? 'fill' : 'regular'} className={favs.includes(l.id) ? 'text-[#c06b4a]' : ''} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section id="story" className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl font-medium">{t('story.title')}</h2>
              <p className="mt-4 leading-relaxed text-[#5c5344]">{t('story.text1')}</p>
              <p className="mt-3 leading-relaxed text-[#5c5344]">{t('story.text2')}</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { v: t('story.stat1Value'), l: t('story.stat1Label') },
                { v: t('story.stat2Value'), l: t('story.stat2Label') },
                { v: t('story.stat3Value'), l: t('story.stat3Label') },
              ].map((s) => (
                <div key={s.l} className="flex flex-col items-center justify-center rounded-2xl border border-[#d8c9ad] bg-white/50 p-4 text-center">
                  <span className="font-display text-4xl font-semibold">{s.v}</span>
                  <span className="mt-1 text-xs tracking-wide text-[#8a7f6d] uppercase">{s.l}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter + footer */}
        <footer className="border-t border-[#d8c9ad] bg-[#1c1a17] py-12 text-[#f7f1e6]">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="font-display text-3xl font-medium">{t('footer.newsletter')}</h2>
                <p className="mt-2 text-sm text-[#d8c9ad]">{t('footer.newsletterText')}</p>
              </div>
              <form onSubmit={subscribe} className="flex flex-col gap-2 sm:flex-row sm:items-start">
                <input type="email" value={newsEmail} onChange={(e) => setNewsEmail(e.target.value)} placeholder={t('footer.placeholder')} className="flex-1 rounded-full border border-[#8a7f6d] bg-transparent px-4 py-3 text-sm placeholder:text-[#8a7f6d] focus:outline-none" />
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f7f1e6] px-6 py-3 text-sm font-medium text-[#1c1a17]">{t('footer.subscribe')} <ArrowRight size={16} /></button>
              </form>
            </div>
            {newsMsg && <p className="mt-3 text-sm text-[#e6d7b8]">{newsMsg}</p>}
            <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-[#d8c9ad] sm:flex-row sm:items-center sm:justify-between">
              <span className="font-display text-xl tracking-[0.22em] text-[#f7f1e6]">{t('app.name')}</span>
              <span>{t('footer.demoNote')}</span>
              <span>© 2027 {t('footer.rights')}</span>
            </div>
          </div>
        </footer>
      </main>

      {/* Bag drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setBagOpen(false)}>
          <aside className="flex h-full w-full max-w-md flex-col overflow-y-auto bg-[#f7f1e6] p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-medium">{t('bag.title')}</h2>
              <button onClick={() => setBagOpen(false)} className="rounded-full border border-[#d8c9ad] p-2" aria-label={t('ui.close')}><X size={17} /></button>
            </div>

            {orderId ? (
              <div className="mt-6 rounded-2xl border border-[#d8c9ad] bg-white/60 p-5 text-center">
                <Check size={32} className="mx-auto text-[#2e7d4f]" />
                <h3 className="mt-2 font-display text-2xl font-medium">{t('bag.orderPlaced')}</h3>
                <p className="mt-1 text-sm text-[#5c5344]">{t('bag.orderThanks')}</p>
                <p className="mt-3 text-sm"><span className="text-[#8a7f6d]">{t('bag.orderNumber')}: </span><strong>{orderId}</strong></p>
                <button onClick={() => { setBagOpen(false); setOrderId(null) }} className="mt-4 rounded-full bg-[#1c1a17] px-6 py-2.5 text-sm text-[#f7f1e6]">{t('bag.continueShopping')}</button>
              </div>
            ) : bag.length === 0 ? (
              <div className="mt-6 text-center">
                <ShoppingBag size={36} className="mx-auto text-[#8a7f6d]" />
                <p className="mt-3 font-medium">{t('bag.empty')}</p>
                <p className="mt-1 text-sm text-[#5c5344]">{t('bag.emptyHint')}</p>
                <button onClick={() => setBagOpen(false)} className="mt-4 rounded-full bg-[#1c1a17] px-6 py-2.5 text-sm text-[#f7f1e6]">{t('bag.continueShopping')}</button>
              </div>
            ) : checkoutOpen ? (
              <form onSubmit={placeOrder} className="mt-5 flex flex-col gap-3">
                <p className="text-sm text-[#5c5344]">{t('bag.demoNote')}</p>
                <label className="text-sm font-medium">{t('bag.name')}
                  <input value={coName} onChange={(e) => setCoName(e.target.value)} placeholder={t('bag.namePlaceholder')} className="mt-1 w-full rounded-xl border border-[#d8c9ad] bg-white px-3 py-2.5 font-normal" />
                </label>
                <label className="text-sm font-medium">{t('bag.email')}
                  <input type="email" value={coEmail} onChange={(e) => setCoEmail(e.target.value)} placeholder={t('bag.emailPlaceholder')} className="mt-1 w-full rounded-xl border border-[#d8c9ad] bg-white px-3 py-2.5 font-normal" />
                </label>
                <label className="text-sm font-medium">{t('bag.address')}
                  <input value={coAddress} onChange={(e) => setCoAddress(e.target.value)} placeholder={t('bag.addressPlaceholder')} className="mt-1 w-full rounded-xl border border-[#d8c9ad] bg-white px-3 py-2.5 font-normal" />
                </label>
                {coError && <p className="text-sm text-red-700">{coError}</p>}
                <p className="flex justify-between border-t border-[#d8c9ad] pt-3 font-medium"><span>{t('bag.subtotal')}</span><span>${subtotal}</span></p>
                <button type="submit" className="rounded-full bg-[#1c1a17] px-6 py-3 text-sm font-medium text-[#f7f1e6]">{t('bag.placeOrder')}</button>
                <button type="button" onClick={() => setCheckoutOpen(false)} className="rounded-full border border-[#d8c9ad] px-6 py-2.5 text-sm">{t('bag.continueShopping')}</button>
              </form>
            ) : (
              <>
                <ul className="mt-5 flex flex-col gap-3">
                  {bag.map((item) => {
                    const l = LOOKS.find((x) => x.id === item.lookId)!
                    return (
                      <li key={item.lookId} className="flex items-center gap-3 rounded-2xl border border-[#d8c9ad] bg-white/60 p-3">
                        <span className="flex h-16 w-12 shrink-0 items-center justify-center rounded-lg" style={{ background: PALETTES[l.color].soft }}>
                          <span className="h-8 w-8 rounded-full border border-black/10" style={{ background: PALETTES[l.color].main }} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-lg leading-tight font-medium">{t(`sets.${l.key}.name`)}</p>
                          <p className="text-sm text-[#5c5344]">${l.price} · 3 {t('looks.pieces')}</p>
                          <div className="mt-1 flex items-center gap-2">
                            <button onClick={() => changeQty(item.lookId, -1)} className="rounded-full border border-[#d8c9ad] p-1" aria-label="Decrease quantity"><Minus size={14} /></button>
                            <span className="text-sm font-medium">{item.qty}</span>
                            <button onClick={() => changeQty(item.lookId, 1)} className="rounded-full border border-[#d8c9ad] p-1" aria-label="Increase quantity"><Plus size={14} /></button>
                            <button onClick={() => removeItem(item.lookId)} className="ms-2 text-xs text-red-700 underline">{t('bag.remove')}</button>
                          </div>
                        </div>
                        <span className="font-semibold">${l.price * item.qty}</span>
                      </li>
                    )
                  })}
                </ul>
                <p className="mt-4 flex justify-between border-t border-[#d8c9ad] pt-3 text-lg font-medium"><span>{t('bag.subtotal')}</span><span>${subtotal}</span></p>
                <p className="mt-1 text-xs text-[#8a7f6d]">{t('bag.demoNote')}</p>
                <button onClick={() => setCheckoutOpen(true)} className="mt-4 rounded-full bg-[#1c1a17] px-6 py-3 text-sm font-medium text-[#f7f1e6]">{t('bag.checkout')} — ${subtotal}</button>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}
