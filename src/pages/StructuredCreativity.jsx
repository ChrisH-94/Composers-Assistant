import { useState } from 'react'

const challenges = [
  {
    id: 1,
    level: 'Beginner',
    levelColor: 'bg-emerald-900/40 text-emerald-300 border-emerald-500/40',
    icon: '🌱',
    title: 'First Melody in C Major',
    description:
      'Write an 8-bar melody in C major using only the notes C, D, E, F, G, A, B. Your melody should start and end on C, use mainly crotchets (quarter notes), and reach a high point somewhere around bar 5 or 6.',
    hints: [
      'Use mostly stepwise motion (moving to the next door note)',
      'Start with an upbeat or on beat 1 of bar 1',
      'Your melody should feel like a complete sentence',
      'Try to make bars 1–4 feel like a question, bars 5–8 like an answer',
    ],
    example: 'C–D–E–G | E–D–C–E | F–E–D–F | E–D–C–  | G–A–G–F | E–F–E–D | C–E–G–E | C–––––',
  },
  {
    id: 2,
    level: 'Beginner',
    levelColor: 'bg-emerald-900/40 text-emerald-300 border-emerald-500/40',
    icon: '🎵',
    title: 'Add a Simple Accompaniment',
    description:
      'Take your 8-bar melody and add a left-hand accompaniment using the I, IV, and V chords in C major (C–E–G, F–A–C, G–B–D). Use one chord per bar and play it as a simple block chord on beat 1.',
    hints: [
      'Bars 1–2: I chord (C major)',
      'Bars 3–4: try IV then V',
      'Bars 5–6: V chord creates tension (G major)',
      'Bars 7–8: return to I for resolution',
    ],
    example: 'Progression: I | I | IV | V | V | IV | I | I',
  },
  {
    id: 3,
    level: 'Intermediate',
    levelColor: 'bg-blue-900/40 text-blue-300 border-blue-500/40',
    icon: '🎼',
    title: 'I–IV–V–I Chord Progression',
    description:
      'Compose a 4-bar passage using the I–IV–V–I progression in G major (G–B–D, C–E–G, D–F#–A, G–B–D). Decorate the chords with a melodic right hand that outlines each chord using arpeggios or neighbour notes.',
    hints: [
      'G major key signature has one sharp: F#',
      'An arpeggio plays the notes of a chord one at a time upwards',
      'Add passing notes between chord tones for a smoother melody',
      'End firmly on the tonic G to give a sense of completion',
    ],
    example: 'Bar 1: G–B–D–B | Bar 2: C–E–G–E | Bar 3: D–F#–A–F# | Bar 4: G–G–G–G',
  },
  {
    id: 4,
    level: 'Intermediate',
    levelColor: 'bg-blue-900/40 text-blue-300 border-blue-500/40',
    icon: '🔄',
    title: 'Develop a Motif in Sequence',
    description:
      'Create a 2-bar motif, then repeat it a step higher (in sequence) for another 2 bars, and once more a step higher again. Finish with a 2-bar cadential phrase that lands on the tonic. Total: 8 bars.',
    hints: [
      'A sequence: same rhythmic + melodic shape, started on a different pitch',
      'Sequences naturally create a sense of rising energy',
      'Three repetitions is the classical sweet spot — not too few, not too many',
      'Your final cadence should be a V–I (dominant to tonic)',
    ],
    example: 'Motif on C: C–D–E | Sequence on D: D–E–F | Sequence on E: E–F–G | Cadence: D–C',
  },
  {
    id: 5,
    level: 'Advanced',
    levelColor: 'bg-purple-900/40 text-purple-300 border-purple-500/40',
    icon: '🎭',
    title: 'Binary Form (AB)',
    description:
      'Write a short piece in binary form: an 8-bar A section starting in the tonic (D major) and ending with a half cadence (V), followed by an 8-bar B section that modulates to the dominant (A major) and returns to close in D major.',
    hints: [
      'D major key signature: F# and C#',
      'The A section ends on an A major chord (the V of D) — leaving tension',
      'The B section begins "away" from home — try starting on A major',
      'Return home to D major in the final 2 bars of B',
    ],
    example: 'A: D major → ends on A major (V). B: starts in A major → returns to D major.',
  },
  {
    id: 6,
    level: 'Advanced',
    levelColor: 'bg-purple-900/40 text-purple-300 border-purple-500/40',
    icon: '🌊',
    title: 'Two-Voice Counterpoint',
    description:
      'Write 4 bars of two-voice counterpoint in C major. The two voices should move mostly in contrary motion, use consonant intervals (3rds, 6ths, 8ths) on the beat, and avoid parallel fifths and octaves.',
    hints: [
      'Contrary motion: one voice goes up as the other goes down',
      '3rds and 6ths are the most pleasing consonant intervals',
      'Parallel 5ths and 8ths sound hollow — check every beat',
      'Dissonances (2nds, 7ths) are allowed as passing notes between beats',
    ],
    example: 'Voice 1: C–D–E–F–G | Voice 2: G–F–E–D–C (contrary motion at the octave)',
  },
]

export default function StructuredCreativity() {
  const [selected, setSelected] = useState(0)
  const [responses, setResponses] = useState({})
  const [saved, setSaved] = useState({})

  const challenge = challenges[selected]

  const handleSave = () => {
    setSaved((s) => ({ ...s, [challenge.id]: true }))
    setTimeout(() => setSaved((s) => ({ ...s, [challenge.id]: false })), 2500)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">🎼</div>
          <h1 className="text-4xl font-bold text-amber-400 mb-3">Structured Creativity</h1>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Work through these calibrated composition challenges. Each one builds a core skill.
            Write your response, notes, or ideas in the text area below each challenge.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Challenge list */}
          <div className="lg:col-span-1">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
              Challenges
            </h2>
            <div className="space-y-2">
              {challenges.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setSelected(i)}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 ${
                    selected === i
                      ? 'bg-amber-500/10 border-amber-500/60 text-amber-300'
                      : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{c.icon}</span>
                    <span className="font-medium text-sm">{c.title}</span>
                  </div>
                  <span className={`inline-block mt-1.5 text-xs px-2 py-0.5 rounded-full border ${c.levelColor}`}>
                    {c.level}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Challenge detail */}
          <div className="lg:col-span-2">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-xl">
              {/* Header */}
              <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-5 border-b border-slate-700">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{challenge.icon}</span>
                  <h2 className="text-xl font-bold text-slate-100">{challenge.title}</h2>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full border ${challenge.levelColor}`}>
                  {challenge.level}
                </span>
              </div>

              <div className="p-6 space-y-5">
                {/* Description */}
                <div>
                  <h3 className="text-amber-400 font-semibold text-sm uppercase tracking-wide mb-2">
                    📋 Your Challenge
                  </h3>
                  <p className="text-slate-300 leading-relaxed">{challenge.description}</p>
                </div>

                {/* Hints */}
                <div className="bg-slate-800/60 rounded-xl p-4">
                  <h3 className="text-emerald-400 font-semibold text-sm uppercase tracking-wide mb-3">
                    💡 Hints &amp; Guidance
                  </h3>
                  <ul className="space-y-2">
                    {challenge.hints.map((h, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-400">
                        <span className="text-emerald-500 shrink-0">→</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Example */}
                <div className="bg-slate-950/60 rounded-xl p-4 border border-slate-700">
                  <h3 className="text-blue-400 font-semibold text-sm uppercase tracking-wide mb-2">
                    🎵 Example Pattern
                  </h3>
                  <code className="text-blue-300 text-sm font-mono">{challenge.example}</code>
                </div>

                {/* Response area */}
                <div>
                  <h3 className="text-slate-400 font-semibold text-sm uppercase tracking-wide mb-2">
                    ✍️ Your Response
                  </h3>
                  <textarea
                    value={responses[challenge.id] || ''}
                    onChange={(e) =>
                      setResponses((r) => ({ ...r, [challenge.id]: e.target.value }))
                    }
                    placeholder="Write your melody notes, describe your compositional choices, or jot down ideas here…"
                    rows={5}
                    className="w-full bg-slate-800 border border-slate-600 focus:border-amber-500 focus:outline-none rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 transition-colors resize-none text-sm"
                  />
                  <div className="flex gap-3 mt-3">
                    <button
                      onClick={handleSave}
                      disabled={!responses[challenge.id]?.trim()}
                      className="bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-900 font-bold text-sm px-5 py-2 rounded-xl transition-all duration-200 hover:scale-105"
                    >
                      {saved[challenge.id] ? '✓ Saved!' : 'Save Response'}
                    </button>
                    <button
                      onClick={() => setResponses((r) => ({ ...r, [challenge.id]: '' }))}
                      className="text-slate-500 hover:text-slate-400 text-sm underline transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
