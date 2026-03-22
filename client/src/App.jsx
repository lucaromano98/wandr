import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Registrati from './pages/Registrati'
import Destinazioni from './pages/Destinazioni'
import Offerte from './pages/Offerte'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-bg text-text">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registrati" element={<Registrati />} />
          <Route path="/destinazioni" element={<Destinazioni />} />
          <Route path="/offerte" element={<Offerte />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App