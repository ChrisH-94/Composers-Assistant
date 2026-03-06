import { useState } from 'react'

function generateMotifSuggestions(motif) {
  const input = motif.trim().toLowerCase()

  const isNoteList = /^[a-g][\s\-,]/i.test(input)

  const harmonicOptions = [
    `Harmonize your motif with a I–V–vi–IV progression. Place the first note over the tonic chord, resolve the leading tone in bar 2, and let the vi chord add emotional weight to the third note. This creates a satisfying sense of arrival.`,
    `Try a pedal point harmonization: hold a sustained tonic bass note (e.g., C) while your motif moves above it. This creates tension as non-chord tones clash gently against the drone, then resolve — a technique Bach used frequently.`,
    `Use a sequence of parallel 6ths beneath your motif. If your melody rises stepwise, the inner voice can mirror the motion a sixth lower, enriching the texture without overwhelming the melodic line.`,
  ]

  const rhythmicOptions = [
    `Augmentation: double the note values of your motif (crotchets become minims, quavers become crotchets). This gives the idea a grand, unhurried quality — perfect for a contrasting section or a climactic restatement.`,
    `Syncopation: shift each note to land just before the beat (on the 'and' of each count). This creates forward momentum and a slightly jazzy feel that contrasts nicely with a straight-rhythm accompaniment.`,
    `Rhythmic fragmentation: take just the first two notes and repeat them in a driving pattern. Beethoven frequently built entire development sections from a tiny rhythmic cell — even a single two-note idea can generate enormous energy.`,
  ]

  const melodicOptions = [
    `Melodic inversion: flip each interval upside down. If your motif rises a minor third then falls a step, the inversion falls a minor third then rises a step. Try playing both versions back-to-back for a satisfying sense of symmetry.`,
    `Retrograde: play your motif backwards. The last note becomes the first. This can create a sense of 'winding back time' and works especially well in transitional passages between sections.`,
    `Interval expansion: widen each interval by one step. A rising 3rd becomes a rising 4th, a falling 2nd becomes a falling 3rd. This opens up the melodic space and can transform an intimate motif into a bold statement.`,
  ]

  const sequenceOptions = [
    `Melodic sequence: repeat your motif starting on a different pitch — typically one step higher or lower each time. Three repetitions (e.g., starting on C, then D, then E) build anticipation naturally. This is one of the most powerful tools in tonal music.`,
    `Canonic imitation: after your motif completes, have a second voice (e.g., the left hand) enter with the same motif two beats later. This creates a 'follow the leader' texture — the foundation of all canons and fugues.`,
    `Call and response: treat your motif as a 'question' (ending on an unstable note) and write a four-bar 'answer' that resolves to the tonic. This antecedent–consequent structure is the backbone of most classical themes.`,
  ]

  return {
    harmonic: harmonicOptions[Math.floor(Math.random() * harmonicOptions.length)],
    rhythmic: rhythmicOptions[Math.floor(Math.random() * rhythmicOptions.length)],
    melodic: melodicOptions[Math.floor(Math.random() * melodicOptions.length)],
    sequence: sequenceOptions[Math.floor(Math.random() * sequenceOptions.length)],
    inputType: isNoteList ? 'note sequence' : 'musical idea',
  }
}

const suggestionCards = [
  {
    key: 'harmonic',
    icon: '🎻',
    title: 'Harmonic Harmonization',
    color: 'border-purple-500/50 bg-purple-900/20',
    titleColor: 'text-purple-300',
  },
  {
    key: 'rhythmic',
    icon: '🥁',
    title: 'Rhythmic Variation',
    color: 'border-blue-500/50 bg-blue-900/20',
    titleColor: 'text-blue-300',
  },
  {
    key: 'melodic',
    icon: '🎵',
    title: 'Melodic Transformation',
    color: 'border-emerald-500/50 bg-emerald-900/20',
    titleColor: 'text-emerald-300',
  },
  {
    key: 'sequence',
    icon: '🔄',
    title: 'Sequence & Imitation',
    color: 'border-amber-500/50 bg-amber-900/20',
    titleColor: 'text-amber-300',
  },
]

export default function MotifDevelopment() {
  const [motif, setMotif] = useState('')
  const [suggestions, setSuggestions] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!motif.trim()) return
    setLoading(true)
    setSuggestions(null)
    setTimeout(() => {
      setSuggestions(generateMotifSuggestions(motif))
      setLoading(false)
    }, 1200)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">🎵</div>
          <h1 className="text-4xl font-bold text-amber-400 mb-3">Motif Development</h1>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Enter a musical motif — either as notes (e.g., <code className="bg-slate-800 px-1.5 py-0.5 rounded text-amber-300">C-E-G-E</code>) or as a
            description (e.g., <em className="text-slate-300">"a rising arpeggio followed by a stepwise fall"</em>). The AI will suggest
            four types of variation to develop your idea.
          </p>
        </div>

        {/* Input form */}
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mb-8 shadow-xl">
          <label className="block text-slate-300 font-semibold mb-2">
            Your Motif or Musical Idea
          </label>
          <textarea
            value={motif}
            onChange={(e) => setMotif(e.target.value)}
            placeholder="e.g. C-E-G-E or 'a short three-note rising figure with a dotted rhythm'"
            rows={3}
            className="w-full bg-slate-800 border border-slate-600 focus:border-amber-500 focus:outline-none rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 transition-colors resize-none"
          />
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <button
              type="submit"
              disabled={!motif.trim() || loading}
              className="bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-900 font-bold px-6 py-2.5 rounded-xl transition-all duration-200 hover:scale-105 shadow-lg shadow-amber-900/40"
            >
              {loading ? 'Analysing…' : 'Develop My Motif →'}
            </button>
            <button
              type="button"
              onClick={() => { setMotif(''); setSuggestions(null) }}
              className="text-slate-400 hover:text-slate-300 text-sm underline transition-colors"
            >
              Clear
            </button>
          </div>

          {/* Example chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-slate-500 text-xs self-center">Try:</span>
            {['C-E-G-E', 'G-F-E-D', 'A falling minor third + step up', 'dotted quarter + eighth + half note'].map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setMotif(ex)}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 text-xs px-3 py-1 rounded-full transition-colors"
              >
                {ex}
              </button>
            ))}
          </div>
        </form>

        {/* Loading */}
        {loading && (
          <div className="text-center py-12">
            <div className="text-5xl animate-bounce mb-4">🎵</div>
            <p className="text-slate-400 animate-pulse">Composing variations…</p>
          </div>
        )}

        {/* Results */}
        {suggestions && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-slate-200 mb-1">
              AI Suggestions for: <span className="text-amber-400 font-normal italic">&ldquo;{motif}&rdquo;</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {suggestionCards.map(({ key, icon, title, color, titleColor }) => (
                <div key={key} className={`border ${color} rounded-2xl p-5 shadow-lg`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">{icon}</span>
                    <h3 className={`font-bold text-lg ${titleColor}`}>{title}</h3>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{suggestions[key]}</p>
                </div>
              ))}
            </div>
            <p className="text-slate-500 text-xs text-center pt-2">
              💡 Tip: Try each suggestion at the piano and listen to how the character of your motif changes.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
