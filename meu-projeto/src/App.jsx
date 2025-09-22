// App.jsx correto
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import Header from './components/Header/Header'
import Home from './pages/Home/Home'
import Tutorial from './pages/Tutorial/Tutorial'
import Exercises from './pages/Exercises/Exercises'
import Results from './pages/Results/Results'
import './App.css'

function App() {
  return (
    <AppProvider>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tutorial" element={<Tutorial />} />
            <Route path="/exercises" element={<Exercises />} />
            <Route path="/results" element={<Results />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  )
}

export default App