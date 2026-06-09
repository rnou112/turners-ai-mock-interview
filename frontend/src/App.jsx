import { useState } from 'react'
import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import Interview from './components/Interview/Interview.jsx'

import './App.css'


function App() {
  const [showPanel, setShowPanel] = useState(false)

  return (
    <div id="container">
      <Header />
      <Hero letsGoClick={() => setShowPanel(true)} />
      {showPanel && (
        <Interview/>
      )}
    </div>
  )
}

export default App
