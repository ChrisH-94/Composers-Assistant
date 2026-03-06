import { useState } from 'react'

const questions = [
  {
    id: 'harmony',
    question: 'How do you typically approach harmony?',
    options: [
      { label: 'Clear, functional chord progressions (I, IV, V)', scores: { Bach: 3, Mozart: 4, Beethoven: 3, Chopin: 1, Debussy: 0 } },
      { label: 'Rich, emotional chords with some dissonance', scores: { Bach: 0, Mozart: 1, Beethoven: 2, Chopin: 4, Debussy: 2 } },
      { label: 'Colourful, non-functional or parallel chords', scores: { Bach: 0, Mozart: 0, Beethoven: 0, Chopin: 2, Debussy: 5 } },
      { label: 'Strict counterpoint with multiple independent lines', scores: { Bach: 5, Mozart: 2, Beethoven: 1, Chopin: 0, Debussy: 0 } },
    ],
  },
  {
    id: 'melody',
    question: 'How would you describe your melodic style?',
    options: [
      { label: 'Flowing, singable lines with balanced phrases', scores: { Bach: 1, Mozart: 5, Beethoven: 1, Chopin: 3, Debussy: 1 } },
      { label: 'Short, punchy motifs that I develop and transform', scores: { Bach: 2, Mozart: 1, Beethoven: 5, Chopin: 0, Debussy: 1 } },
      { label: 'Long, expressive lines with lots of emotion', scores: { Bach: 0, Mozart: 1, Beethoven: 1, Chopin: 5, Debussy: 2 } },
      { label: 'Fragmentary, impressionistic — more about texture than tune', scores: { Bach: 0, Mozart: 0, Beethoven: 0, Chopin: 1, Debussy: 5 } },
    ],
  },
  {
    id: 'rhythm',
    question: 'What is your relationship with rhythm?',
    options: [
      { label: 'Strict and steady — rhythm drives my music forward', scores: { Bach: 5, Mozart: 3, Beethoven: 3, Chopin: 0, Debussy: 1 } },
      { label: 'Flexible and expressive — I speed up and slow down freely', scores: { Bach: 0, Mozart: 0, Beethoven: 0, Chopin: 5, Debussy: 2 } },
      { label: 'Strongly rhythmic with punchy accents and syncopation', scores: { Bach: 1, Mozart: 1, Beethoven: 5, Chopin: 0, Debussy: 0 } },
      { label: 'Fluid and flowing — rhythm blurs into texture', scores: { Bach: 0, Mozart: 1, Beethoven: 0, Chopin: 2, Debussy: 5 } },
    ],
  },
  {
    id: 'texture',
    question: 'What kind of musical texture do you prefer?',
    options: [
      { label: 'Multiple equal voices woven together (polyphony)', scores: { Bach: 5, Mozart: 1, Beethoven: 1, Chopin: 0, Debussy: 1 } },
      { label: 'Melody on top, clear accompaniment underneath', scores: { Bach: 0, Mozart: 5, Beethoven: 2, Chopin: 2, Debussy: 1 } },
      { label: 'Big, powerful, orchestral textures with thick chords', scores: { Bach: 0, Mozart: 1, Beethoven: 5, Chopin: 1, Debussy: 1 } },
      { label: 'Hazy, blended, atmospheric — colours more than lines', scores: { Bach: 0, Mozart: 0, Beethoven: 0, Chopin: 2, Debussy: 5 } },
    ],
  },
  {
    id: 'emotion',
    question: 'What emotional quality do you most aim for in your music?',
    options: [
      { label: 'Intellectual beauty — perfect order and mathematical elegance', scores: { Bach: 5, Mozart: 2, Beethoven: 0, Chopin: 0, Debussy: 1 } },
      { label: 'Grace and charm — elegant, pleasing, balanced', scores: { Bach: 1, Mozart: 5, Beethoven: 0, Chopin: 1, Debussy: 1 } },
      { label: 'Struggle and triumph — drama, conflict, heroism', scores: { Bach: 0, Mozart: 0, Beethoven: 5, Chopin: 1, Debussy: 0 } },
      { label: 'Deep personal emotion — longing, nostalgia, passion', scores: { Bach: 0, Mozart: 0, Beethoven: 1, Chopin: 5, Debussy: 2 } },
      { label: 'Atmosphere and imagery — painting a scene or mood', scores: { Bach: 0, Mozart: 0, Beethoven: 0, Chopin: 1, Debussy: 5 } },
    ],
  },
  {
    id: 'form',
    question: 'How do you structure your pieces?',
    options: [
      { label: 'Strict formal patterns — fugue, canon, inventions', scores: { Bach: 5, Mozart: 1, Beethoven: 0, Chopin: 0, Debussy: 0 } },
      { label: 'Clear, symmetrical forms — sonata, rondo, minuet', scores: { Bach: 1, Mozart: 5, Beethoven: 3, Chopin: 0, Debussy: 0 } },
      { label: 'Large-scale drama — slow build, explosive climax, resolution', scores: { Bach: 0, Mozart: 1, Beethoven: 5, Chopin: 1, Debussy: 0 } },
      { label: 'Short character pieces — nocturnes, études, miniatures', scores: { Bach: 0, Mozart: 0, Beethoven: 0, Chopin: 5, Debussy: 3 } },
      { label: 'Free, impressionistic — form follows feeling and colour', scores: { Bach: 0, Mozart: 0, Beethoven: 0, Chopin: 1, Debussy: 5 } },
    ],
  },
]

const composerProfiles = {
  Bach: {
    emoji: '🎻',
    period: 'Baroque',
    description:
      'You think in lines, not layers. Like Bach, you have an instinct for counterpoint — the art of weaving multiple independent voices into a unified whole. Your music is architecturally precise, mathematically elegant, and deeply ordered. The fugue and the invention are your natural forms.',
    listenTo: 'Well-Tempered Clavier, Two-Part Inventions, St Matthew Passion',
    color: 'from-yellow-900/50 to-amber-900/30',
    border: 'border-yellow-500/50',
    accent: 'text-yellow-300',
  },
  Mozart: {
    emoji: '🎹',
    period: 'Classical',
    description:
      'Clarity and grace define your musical personality. Like Mozart, you have a gift for writing melodies that feel inevitable — perfectly balanced, effortlessly singable, and exquisitely proportioned. You understand that simplicity, handled with skill, is the highest form of musical art.',
    listenTo: 'Piano Sonata K.331, Symphony No.40, The Magic Flute',
    color: 'from-blue-900/50 to-indigo-900/30',
    border: 'border-blue-500/50',
    accent: 'text-blue-300',
  },
  Beethoven: {
    emoji: '⚡',
    period: 'Classical-Romantic',
    description:
      'Drama and development are in your DNA. Like Beethoven, you see music as a heroic struggle — tension must be created, developed, and ultimately resolved in triumph. Your music grows from seeds: a tiny motif can become an entire world. You are not afraid of silence, sudden volume, or unexpected harmonic turns.',
    listenTo: 'Piano Sonata "Pathétique", Symphony No.5, "Moonlight" Sonata',
    color: 'from-orange-900/50 to-red-900/30',
    border: 'border-orange-500/50',
    accent: 'text-orange-300',
  },
  Chopin: {
    emoji: '🌹',
    period: 'Romantic',
    description:
      'You compose from the heart. Like Chopin, your music is deeply personal — a diary of feeling written in notes. Your melodic lines breathe and sing, your harmonies are rich with longing, and your rhythms flex with the natural ebb and flow of emotion. The piano, for you, is the most intimate instrument.',
    listenTo: 'Nocturne Op.9 No.2, Ballade No.1, Étude Op.10 No.3',
    color: 'from-rose-900/50 to-pink-900/30',
    border: 'border-rose-500/50',
    accent: 'text-rose-300',
  },
  Debussy: {
    emoji: '🌊',
    period: 'Impressionist',
    description:
      'Sound, for you, is colour and light. Like Debussy, you are drawn to atmosphere over argument, texture over theme. You hear music the way a painter sees light — in shimmering layers, blended edges, and unexpected hues. Traditional rules feel like constraints; you prefer to follow your ear into uncharted harmonic territory.',
    listenTo: 'Clair de Lune, La Cathédrale Engloutie, Préludes Book I',
    color: 'from-cyan-900/50 to-teal-900/30',
    border: 'border-cyan-500/50',
    accent: 'text-cyan-300',
  },
}

export default function StyleFingerprinting() {
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const allAnswered = questions.every((q) => answers[q.id] !== undefined)

  const handleAnswer = (questionId, optionIndex) => {
    setAnswers((a) => ({ ...a, [questionId]: optionIndex }))
  }

  const handleAnalyse = () => {
    setLoading(true)
    setResult(null)
    setTimeout(() => {
      // Tally scores
      const scores = { Bach: 0, Mozart: 0, Beethoven: 0, Chopin: 0, Debussy: 0 }
      questions.forEach((q) => {
        const optionIndex = answers[q.id]
        if (optionIndex !== undefined) {
          const option = q.options[optionIndex]
          Object.entries(option.scores).forEach(([composer, score]) => {
            scores[composer] += score
          })
        }
      })
      const topComposer = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0]
      const total = Object.values(scores).reduce((a, b) => a + b, 0)
      const percentages = Object.fromEntries(
        Object.entries(scores).map(([k, v]) => [k, Math.round((v / total) * 100)])
      )
      setResult({ topComposer, scores, percentages })
      setLoading(false)
    }, 1800)
  }

  const handleReset = () => {
    setAnswers({})
    setResult(null)
  }

  const profile = result ? composerProfiles[result.topComposer] : null

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">🎭</div>
          <h1 className="text-4xl font-bold text-amber-400 mb-3">Style Fingerprinting</h1>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Answer six questions about your compositional instincts and discover which historical
            composer you most resemble. Your answers will generate a unique creative profile.
          </p>
        </div>

        {!result ? (
          <>
            {/* Questions */}
            <div className="space-y-6 mb-8">
              {questions.map((q, qi) => (
                <div key={q.id} className="bg-slate-900 border border-slate-700 rounded-2xl p-5 shadow-lg">
                  <div className="flex items-start gap-3 mb-4">
                    <span className="bg-amber-500 text-slate-900 font-black text-sm w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      {qi + 1}
                    </span>
                    <h3 className="font-semibold text-slate-100 text-base leading-snug">{q.question}</h3>
                  </div>
                  <div className="space-y-2 pl-10">
                    {q.options.map((opt, oi) => (
                      <button
                        key={oi}
                        onClick={() => handleAnswer(q.id, oi)}
                        className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition-all duration-150 ${
                          answers[q.id] === oi
                            ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                            : 'bg-slate-800 border-slate-600 text-slate-300 hover:border-slate-400 hover:text-slate-100'
                        }`}
                      >
                        <span className="mr-2">{answers[q.id] === oi ? '●' : '○'}</span>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-slate-500 mb-1.5">
                <span>{Object.keys(answers).length} of {questions.length} answered</span>
                <span>{allAnswered ? 'Ready to analyse!' : `${questions.length - Object.keys(answers).length} remaining`}</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div
                  className="bg-amber-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(Object.keys(answers).length / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <button
              onClick={handleAnalyse}
              disabled={!allAnswered || loading}
              className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-900 font-black text-lg py-3.5 rounded-2xl transition-all duration-200 hover:scale-[1.02] shadow-xl shadow-amber-900/40"
            >
              {loading ? '🔍 Analysing your style…' : '🎭 Reveal My Composer Profile →'}
            </button>
          </>
        ) : (
          <>
            {/* Result */}
            <div className={`bg-gradient-to-br ${profile.color} border ${profile.border} rounded-2xl overflow-hidden shadow-2xl mb-6`}>
              <div className="bg-slate-900/60 px-6 py-5 border-b border-slate-800/60">
                <p className="text-slate-500 text-sm uppercase tracking-widest mb-2">Your Style Profile</p>
                <div className="flex items-center gap-4">
                  <span className="text-5xl">{profile.emoji}</span>
                  <div>
                    <h2 className={`text-4xl font-black ${profile.accent}`}>{result.topComposer}</h2>
                    <span className="text-slate-400 text-sm">{profile.period} Composer</span>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-slate-200 leading-relaxed mb-5">{profile.description}</p>
                <div className="bg-slate-900/50 rounded-xl p-4">
                  <p className="text-xs text-slate-500 uppercase font-semibold tracking-wide mb-1">🎧 Listen to</p>
                  <p className="text-slate-300 text-sm italic">{profile.listenTo}</p>
                </div>
              </div>
            </div>

            {/* Score breakdown */}
            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 mb-6 shadow-lg">
              <h3 className="font-bold text-slate-300 mb-4">Style Affinity Breakdown</h3>
              <div className="space-y-3">
                {Object.entries(result.percentages)
                  .sort((a, b) => b[1] - a[1])
                  .map(([composer, pct]) => (
                    <div key={composer} className="flex items-center gap-3">
                      <span className="text-slate-400 text-sm w-24 shrink-0">{composerProfiles[composer].emoji} {composer}</span>
                      <div className="flex-1 bg-slate-800 rounded-full h-2.5">
                        <div
                          className="bg-amber-500 h-2.5 rounded-full transition-all duration-700"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-amber-400 text-sm font-bold w-10 text-right">{pct}%</span>
                    </div>
                  ))}
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 font-semibold py-3 rounded-2xl transition-all duration-200"
            >
              ↺ Retake the Quiz
            </button>
          </>
        )}
      </div>
    </div>
  )
}
