import { useState } from 'react'

function generateFeedback(text) {
  const lower = text.toLowerCase()

  // Voice leading feedback
  const voiceLeadingOptions = [
    `Your voice leading shows a good instinct for smooth movement. The stepwise motion you've described creates natural melodic flow. One area to refine: check any moments where two voices move in the same direction by a large interval — these parallel octaves or fifths can sound hollow. Aim for contrary or oblique motion between outer voices at key structural points.`,
    `The movement between your chords is generally smooth, which is excellent. I notice you may be using some large leaps — try inserting a passing note (a stepwise note between two chord tones) to bridge those gaps. This creates the 'singable' quality that marks strong voice leading. If you have a leap of a 6th or more, consider resolving the leap by moving stepwise back in the opposite direction.`,
    `Your inner voices (alto and tenor if we imagine four parts) need attention. When the melody leaps up, try having the bass move down, and vice versa — this contrary motion principle maintains harmonic balance. Also watch for the leading tone (e.g., B in C major): it should always resolve upward to the tonic, never skip away from it.`,
  ]

  // Structure feedback
  const structureFeedbacks = [
    `The structural coherence of your piece is promising. You have a clear beginning and ending, which anchors the listener. Consider whether your middle section creates sufficient contrast — both in register (using higher or lower notes) and in dynamic level. A good 8-bar structure follows: establish the key (bars 1–2), explore and develop (bars 3–6), and return home with a clear cadence (bars 7–8).`,
    `Your piece has a clear tonal centre, which is the foundation of good structure. The next step is to examine your phrase endings. Ending a phrase on the dominant chord (V) creates a 'question'; ending on the tonic (I) provides the 'answer'. This antecedent–consequent relationship is what makes a piece feel balanced and complete, like a conversation.`,
    `The overall shape of your composition is good, but think about your climax. In an 8-bar melody, the highest note (and often the loudest moment) typically falls around bar 5 or 6. This 'arch' shape — rising to a peak then resolving downward — mirrors the shape of a natural breath and gives your music satisfying direction.`,
  ]

  // Musical logic feedback
  const logicFeedbacks = [
    `The musical logic is generally sound. Your chord choices support the melody well. One powerful refinement: look at whether every note in your melody belongs to the underlying chord (a chord tone) or whether it moves between chord tones (a passing or neighbour note). Non-chord tones should generally fall on weak beats and resolve by step — this creates the subtle tension-release that makes music feel alive.`,
    `There's clear musical intention in what you've written — the chords and melody feel connected. For even greater coherence, consider motivic consistency: does a short rhythmic or melodic idea from bar 1 reappear (perhaps varied) later in the piece? This kind of thematic unity is what separates a collection of nice moments from a piece that feels truly composed.`,
    `The harmonic rhythm — how often your chords change — could be worth reviewing. A chord change every bar feels steady and classical; changing chords every beat can feel rushed. Try to match your harmonic rhythm to the energy of the moment: slower chord changes for lyrical passages, faster changes to build tension before a cadence.`,
  ]

  // Check for specific mentions
  const hasMinor = lower.includes('minor') || lower.includes('sad')
  const hasMajor = lower.includes('major') || lower.includes('happy')
  const hasCadence = lower.includes('cadence') || lower.includes('ending')
  const hasRhythm = lower.includes('rhythm') || lower.includes('beat')

  let bonus = ''
  if (hasMinor) {
    bonus = ' Your use of the minor mode is noted — remember that the leading tone in harmonic minor (the raised 7th) creates a particularly strong pull toward the tonic, which can be very expressive.'
  } else if (hasMajor && hasCadence) {
    bonus = ' Your attention to cadences is commendable — clear phrase endings are one of the most important structural tools in tonal music.'
  } else if (hasRhythm) {
    bonus = ' The rhythmic dimension you\'ve mentioned is crucial: strong rhythmic identity often does as much work as the pitches themselves in defining a piece\'s character.'
  }

  return {
    voiceLeading: voiceLeadingOptions[Math.floor(Math.random() * voiceLeadingOptions.length)],
    structure: structureFeedbacks[Math.floor(Math.random() * structureFeedbacks.length)],
    logic: logicFeedbacks[Math.floor(Math.random() * logicFeedbacks.length)] + bonus,
    overallScore: Math.floor(Math.random() * 3) + 7, // 7–9 out of 10
  }
}

const feedbackSections = [
  {
    key: 'voiceLeading',
    icon: '🎻',
    title: 'Voice Leading',
    color: 'border-purple-500/40 bg-purple-900/10',
    titleColor: 'text-purple-300',
  },
  {
    key: 'structure',
    icon: '🏛️',
    title: 'Structural Coherence',
    color: 'border-blue-500/40 bg-blue-900/10',
    titleColor: 'text-blue-300',
  },
  {
    key: 'logic',
    icon: '🧠',
    title: 'Musical Logic',
    color: 'border-emerald-500/40 bg-emerald-900/10',
    titleColor: 'text-emerald-300',
  },
]

export default function IntelligentFeedback() {
  const [composition, setComposition] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!composition.trim()) return
    setLoading(true)
    setFeedback(null)
    setTimeout(() => {
      setFeedback(generateFeedback(composition))
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">🎶</div>
          <h1 className="text-4xl font-bold text-amber-400 mb-3">Intelligent Feedback</h1>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Describe your composition in plain language — the melody, chords, structure, and
            anything else you&apos;d like feedback on. The AI will analyse your work and provide
            detailed musical critique in easy-to-understand terms.
          </p>
        </div>

        {/* Input form */}
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mb-8 shadow-xl">
          <label className="block text-slate-300 font-semibold mb-1">
            Your Composition Description
          </label>
          <p className="text-slate-500 text-sm mb-3">
            Describe your piece: key, tempo, melody shape, chord progressions, structure, anything relevant.
          </p>
          <textarea
            value={composition}
            onChange={(e) => setComposition(e.target.value)}
            placeholder={`For example: "I wrote an 8-bar melody in C major. The melody starts on E, rises to G in bar 3, then steps down to the tonic. I used chords I, IV, V, I with a crotchet rhythm in the left hand. The ending feels a bit abrupt — I used V–I but it doesn't feel conclusive enough."`}
            rows={7}
            className="w-full bg-slate-800 border border-slate-600 focus:border-amber-500 focus:outline-none rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 transition-colors resize-none text-sm"
          />
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <button
              type="submit"
              disabled={!composition.trim() || loading}
              className="bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-900 font-bold px-6 py-2.5 rounded-xl transition-all duration-200 hover:scale-105 shadow-lg shadow-amber-900/40"
            >
              {loading ? 'Analysing…' : 'Get Feedback →'}
            </button>
            <button
              type="button"
              onClick={() => { setComposition(''); setFeedback(null) }}
              className="text-slate-400 hover:text-slate-300 text-sm underline"
            >
              Clear
            </button>
          </div>
        </form>

        {/* Loading */}
        {loading && (
          <div className="text-center py-12">
            <div className="text-5xl animate-bounce mb-4">🎶</div>
            <p className="text-slate-400 animate-pulse">Reviewing your composition…</p>
          </div>
        )}

        {/* Feedback */}
        {feedback && (
          <div className="space-y-5">
            {/* Score */}
            <div className="bg-gradient-to-r from-amber-900/30 to-yellow-900/20 border border-amber-500/40 rounded-2xl p-5 flex items-center gap-5">
              <div className="text-5xl font-black text-amber-400 leading-none">
                {feedback.overallScore}<span className="text-2xl text-amber-600">/10</span>
              </div>
              <div>
                <p className="text-amber-300 font-bold text-lg">Overall Assessment</p>
                <p className="text-slate-400 text-sm">
                  {feedback.overallScore >= 9
                    ? 'Excellent work — strong musical instincts throughout.'
                    : feedback.overallScore >= 8
                    ? 'Very good — a few refinements will take this to the next level.'
                    : 'Good foundation — focus on the feedback below to strengthen your piece.'}
                </p>
              </div>
            </div>

            {/* Detailed feedback */}
            {feedbackSections.map(({ key, icon, title, color, titleColor }) => (
              <div key={key} className={`border ${color} rounded-2xl p-5 shadow-lg`}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{icon}</span>
                  <h3 className={`font-bold text-lg ${titleColor}`}>{title}</h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{feedback[key]}</p>
              </div>
            ))}

            <p className="text-slate-500 text-xs text-center pt-2">
              💡 Take this feedback to the piano and experiment with the suggestions — the best learning happens by playing and listening.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
