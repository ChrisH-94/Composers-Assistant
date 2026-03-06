import { Link } from 'react-router-dom'

const modules = [
  {
    to: '/motif',
    icon: '🎵',
    title: 'Motif Development',
    description:
      'Input a musical motif and receive AI-powered suggestions for harmonic, rhythmic, and melodic variations.',
    color: 'from-purple-900/60 to-purple-800/30',
    border: 'border-purple-500/40',
    hover: 'hover:border-purple-400',
  },
  {
    to: '/stylistic',
    icon: '🎹',
    title: 'Stylistic Immersion',
    description:
      'Choose a master composer — Bach, Mozart, Chopin, Beethoven, or Debussy — and learn the secrets of their style.',
    color: 'from-blue-900/60 to-blue-800/30',
    border: 'border-blue-500/40',
    hover: 'hover:border-blue-400',
  },
  {
    to: '/structured',
    icon: '🎼',
    title: 'Structured Creativity',
    description:
      'Take on calibrated composition challenges designed to build real musicianship step by step.',
    color: 'from-emerald-900/60 to-emerald-800/30',
    border: 'border-emerald-500/40',
    hover: 'hover:border-emerald-400',
  },
  {
    to: '/feedback',
    icon: '🎶',
    title: 'Intelligent Feedback',
    description:
      'Paste your composition description and get plain-English feedback on voice leading, structure, and musical logic.',
    color: 'from-rose-900/60 to-rose-800/30',
    border: 'border-rose-500/40',
    hover: 'hover:border-rose-400',
  },
  {
    to: '/fingerprint',
    icon: '🎭',
    title: 'Style Fingerprinting',
    description:
      'Describe how you compose and discover which historical composer your musical personality most resembles.',
    color: 'from-amber-900/60 to-amber-800/30',
    border: 'border-amber-500/40',
    hover: 'hover:border-amber-400',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 opacity-80" />
        <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiPjxwYXRoIGQ9Ik0zNiAxOGMwLTkuOTQtOC4wNi0xOC0xOC0xOFMwIDguMDYgMCAxOHM4LjA2IDE4IDE4IDE4IDE4LTguMDYgMTgtMTh6Ii8+PC9nPjwvZz48L3N2Zz4=')] " />
        <div className="relative max-w-5xl mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-6">🎼</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-300 bg-clip-text text-transparent">
            Composer&apos;s Assistant
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-3 font-light">
            Your AI-powered guide to musical composition
          </p>
          <p className="text-slate-400 max-w-2xl mx-auto mb-10 text-base md:text-lg leading-relaxed">
            Whether you&apos;re writing your first melody or experimenting with counterpoint,
            this toolkit helps piano students at Grade 3 and beyond unlock their creative voice.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/motif"
              className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-6 py-3 rounded-xl transition-all duration-200 shadow-lg shadow-amber-900/40 hover:shadow-amber-700/50 hover:scale-105"
            >
              Start Composing →
            </Link>
            <Link
              to="/fingerprint"
              className="bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/40 hover:border-amber-400 font-semibold px-6 py-3 rounded-xl transition-all duration-200"
            >
              Find My Style 🎭
            </Link>
          </div>
        </div>
      </div>

      {/* Info strip */}
      <div className="bg-slate-900 border-y border-slate-800 py-6">
        <div className="max-w-5xl mx-auto px-4 flex flex-wrap justify-center gap-8 text-center">
          {[
            { icon: '🎓', text: 'Grade 3+ Level' },
            { icon: '🤖', text: 'AI-Powered Feedback' },
            { icon: '🎹', text: '5 Composer Styles' },
            { icon: '🏆', text: 'Structured Challenges' },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-slate-300">
              <span className="text-2xl">{icon}</span>
              <span className="font-medium">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Module cards */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-slate-100 mb-2">
          Explore the Modules
        </h2>
        <p className="text-slate-400 text-center mb-10">
          Five tools to help you grow as a composer
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map(({ to, icon, title, description, color, border, hover }) => (
            <Link
              key={to}
              to={to}
              className={`group relative bg-gradient-to-br ${color} border ${border} ${hover} rounded-2xl p-6 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-black/50 cursor-pointer`}
            >
              <div className="text-4xl mb-4">{icon}</div>
              <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-amber-300 transition-colors">
                {title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
              <div className="mt-4 text-amber-400 text-sm font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                Open module →
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="bg-slate-900/60 border-t border-slate-800 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-100 mb-10">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                step: '1',
                icon: '✍️',
                title: 'Describe Your Music',
                desc: 'Type in a motif, chord progression, or composition idea using everyday language.',
              },
              {
                step: '2',
                icon: '🤖',
                title: 'Get AI Analysis',
                desc: 'Our assistant applies music theory to give you actionable, educational suggestions.',
              },
              {
                step: '3',
                icon: '🎵',
                title: 'Compose & Improve',
                desc: 'Take the feedback, experiment at the piano, and build your compositional skills.',
              },
            ].map(({ step, icon, title, desc }) => (
              <div key={step} className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-amber-500 text-slate-900 font-bold text-xl flex items-center justify-center mb-4 shadow-lg shadow-amber-900/50">
                  {step}
                </div>
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="font-bold text-slate-100 mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
