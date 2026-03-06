import { useState } from 'react'

const composers = {
  Bach: {
    emoji: '🎻',
    period: 'Baroque (1685–1750)',
    color: 'border-yellow-500/50 bg-yellow-900/10',
    accent: 'text-yellow-300',
    badge: 'bg-yellow-900/40 text-yellow-300 border-yellow-500/40',
    characteristics: [
      'Counterpoint & polyphony: multiple independent melodic lines woven together',
      'Strict voice leading — each voice moves by step or small leap where possible',
      'Ornamental figures: trills (tr), mordents, and turns decorating melodic peaks',
      'Sequential patterns: a short motif repeated at successively different pitches',
      'Clear tonal architecture with predictable cadences (perfect, imperfect, plagal)',
      'Basso continuo: a driving, continuous bass line underpinning the texture',
    ],
    tips: [
      'Begin with a clear subject (theme) of 2–4 bars that outlines the key.',
      'Answer your subject a fifth higher (or fourth lower) in another voice.',
      'Use contrary motion often — if one voice goes up, let another go down.',
      'Avoid parallel 5ths and octaves between any two voices.',
      'End each major section with a firm cadence, ideally a perfect authentic cadence.',
    ],
    example:
      'In the opening of the Well-Tempered Clavier Prelude No.1, a simple broken-chord figure repeats in strict rhythmic sequences — showing how a single idea can build a complete texture.',
  },
  Mozart: {
    emoji: '🎹',
    period: 'Classical (1756–1791)',
    color: 'border-blue-500/50 bg-blue-900/10',
    accent: 'text-blue-300',
    badge: 'bg-blue-900/40 text-blue-300 border-blue-500/40',
    characteristics: [
      'Balanced phrase structure: 4-bar antecedent answered by a 4-bar consequent',
      'Elegant melodic contour — mostly stepwise with expressive leaps at climaxes',
      'Alberti bass accompaniment (broken chord pattern: low–high–middle–high)',
      'Clear functional harmony with prominent I, IV, V, V7 progressions',
      'Homophonic texture: one dominant melody supported by chordal accompaniment',
      'Dynamic contrasts (piano/forte) as structural markers, not just expression',
    ],
    tips: [
      'Shape your melody in a balanced 8-bar period (question + answer).',
      'Use the Alberti bass (C–G–E–G, C–G–E–G) in the left hand for a classical feel.',
      'Mark clear phrase endings with a half cadence (ending on V) then a perfect cadence.',
      'Keep ornamentation light — a simple turn or trill at phrase peaks is enough.',
      'Contrast is key: a lyrical theme answered by a lighter, more playful continuation.',
    ],
    example:
      'The opening of Piano Sonata K.331 presents a theme with perfect 4+4 balance, gentle ornamentation, and a graceful melody over simple harmonic support — the epitome of classical style.',
  },
  Chopin: {
    emoji: '🌹',
    period: 'Romantic (1810–1849)',
    color: 'border-rose-500/50 bg-rose-900/10',
    accent: 'text-rose-300',
    badge: 'bg-rose-900/40 text-rose-300 border-rose-500/40',
    characteristics: [
      'Singing, cantabile melody that breathes and phrases naturally',
      'Rubato: flexible tempo that pushes and pulls to shape emotional expression',
      'Extended harmonies: 7th, 9th, and chromatic chords enrich the palette',
      'Wide, arpeggiated left-hand accompaniment spanning the full keyboard',
      'Expressive chromaticism — notes outside the key add colour and longing',
      'Intimate, introspective character; music as personal emotional diary',
    ],
    tips: [
      'Let your melody "sing" — give it time to breathe with slight tempo flexibility.',
      'Try a waltz bass: a low bass note on beat 1, chords on beats 2 and 3.',
      'Add a chromatic passing note (e.g., B♭ in C major) for a touch of longing.',
      'Use the sustain pedal to blend harmonies together into a wash of sound.',
      'Shape dynamic arcs: a gradual rise to a climax, then a gentle retreat.',
    ],
    example:
      'Nocturne Op.9 No.2 features a long-breathed melody with rich ornamentation over an arpeggiated accompaniment — every phrase shaping itself like a vocal line.',
  },
  Beethoven: {
    emoji: '⚡',
    period: 'Classical-Romantic (1770–1827)',
    color: 'border-orange-500/50 bg-orange-900/10',
    accent: 'text-orange-300',
    badge: 'bg-orange-900/40 text-orange-300 border-orange-500/40',
    characteristics: [
      'Motivic development: a tiny cell (even 4 notes) drives entire movements',
      'Dramatic dynamic contrasts — sudden sforzandos (sf) and subito pianos',
      'Unexpected harmonic shifts to remote keys (third relations)',
      'Strongly rhythmic themes; syncopation and off-beat accents create tension',
      'Large-scale formal architecture; development sections are transformational',
      'Heroic, conflict-driven narrative arc from tension to triumphant resolution',
    ],
    tips: [
      'Start with a short, strongly rhythmic motif — even just 3 or 4 notes.',
      'Transform your motif by changing its rhythm, dynamics, or harmonization.',
      'Use sudden loud chords (sfz) after soft passages for dramatic impact.',
      'Move unexpectedly to a distant key (e.g., from C major to A♭ major) for drama.',
      'Build to a climax by repeating your motif in sequence, getting louder each time.',
    ],
    example:
      'The famous four-note opening of Symphony No.5 (short-short-short-LONG) is arguably the most developed motif in all of music — Beethoven uses it as the seed for an entire symphony.',
  },
  Debussy: {
    emoji: '🌊',
    period: 'Impressionist (1862–1918)',
    color: 'border-cyan-500/50 bg-cyan-900/10',
    accent: 'text-cyan-300',
    badge: 'bg-cyan-900/40 text-cyan-300 border-cyan-500/40',
    characteristics: [
      'Whole-tone and pentatonic scales replace traditional major/minor',
      'Chords used for colour and atmosphere, not just function',
      'Parallel chord movement — the same chord shape slid up or down in parallel',
      'Hazy, blended textures using the sustain pedal liberally',
      'Programmatic imagery: music paints a scene, mood, or sensory impression',
      'Avoidance of clear-cut cadences; endings dissolve rather than resolve firmly',
    ],
    tips: [
      'Try the whole-tone scale (C–D–E–F#–G#–A#–C) — every note equally spaced.',
      'Stack parallel major 7th chords and slide them up by step for a dreamy effect.',
      'Use the pentatonic scale (C–D–E–G–A) for an open, Eastern-influenced sound.',
      'Hold the sustain pedal through harmonic changes to let colours blend and blur.',
      'Think in images: "What does this music feel like?" rather than "Is this in key?"',
    ],
    example:
      'Clair de Lune opens with rich parallel chords creating a shimmering moonlit texture — harmony here is pure atmosphere, not function.',
  },
}

export default function StylisticImmersion() {
  const [selected, setSelected] = useState(null)
  const composer = selected ? composers[selected] : null

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">🎹</div>
          <h1 className="text-4xl font-bold text-amber-400 mb-3">Stylistic Immersion</h1>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Select a master composer and explore the essential characteristics and compositional
            secrets of their unique style. Each guide gives you practical tips you can apply immediately.
          </p>
        </div>

        {/* Composer selection */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-10">
          {Object.entries(composers).map(([name, data]) => (
            <button
              key={name}
              onClick={() => setSelected(name)}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all duration-200 hover:scale-105 cursor-pointer ${
                selected === name
                  ? `${data.color} ${data.accent} border-opacity-100 shadow-xl`
                  : 'border-slate-700 bg-slate-800/50 text-slate-300 hover:border-slate-500'
              }`}
            >
              <span className="text-3xl">{data.emoji}</span>
              <span className="font-semibold text-sm">{name}</span>
              <span className="text-xs text-slate-500 text-center leading-tight">{data.period.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Detail panel */}
        {!composer && (
          <div className="text-center py-16 text-slate-600">
            <div className="text-6xl mb-4">👆</div>
            <p className="text-lg">Select a composer above to explore their style</p>
          </div>
        )}

        {composer && (
          <div className={`border ${composer.color} rounded-2xl overflow-hidden shadow-2xl`}>
            {/* Composer header */}
            <div className="bg-slate-900/80 px-6 py-5 flex items-center gap-4 border-b border-slate-800">
              <span className="text-5xl">{composer.emoji}</span>
              <div>
                <h2 className={`text-3xl font-bold ${composer.accent}`}>{selected}</h2>
                <span className={`inline-block mt-1 text-xs px-3 py-1 rounded-full border ${composer.badge}`}>
                  {composer.period}
                </span>
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Characteristics */}
              <div>
                <h3 className={`text-lg font-bold mb-4 ${composer.accent}`}>
                  🎼 Style Characteristics
                </h3>
                <ul className="space-y-3">
                  {composer.characteristics.map((c, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                      <span className="text-amber-500 mt-0.5 shrink-0">◆</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tips */}
              <div>
                <h3 className={`text-lg font-bold mb-4 ${composer.accent}`}>
                  💡 Compositional Tips
                </h3>
                <ul className="space-y-3">
                  {composer.tips.map((t, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                      <span className="text-emerald-400 mt-0.5 shrink-0 font-bold">{i + 1}.</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Example */}
            <div className="mx-6 mb-6 p-4 bg-slate-900/60 rounded-xl border border-slate-700">
              <p className="text-xs text-slate-500 uppercase font-semibold tracking-wide mb-2">
                📖 Listen & Learn
              </p>
              <p className="text-slate-300 text-sm leading-relaxed italic">{composer.example}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
