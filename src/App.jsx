import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import MotifDevelopment from './pages/MotifDevelopment'
import StylisticImmersion from './pages/StylisticImmersion'
import StructuredCreativity from './pages/StructuredCreativity'
import IntelligentFeedback from './pages/IntelligentFeedback'
import StyleFingerprinting from './pages/StyleFingerprinting'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/motif" element={<MotifDevelopment />} />
        <Route path="/stylistic" element={<StylisticImmersion />} />
        <Route path="/structured" element={<StructuredCreativity />} />
        <Route path="/feedback" element={<IntelligentFeedback />} />
        <Route path="/fingerprint" element={<StyleFingerprinting />} />
      </Routes>
    </div>
  )
}

