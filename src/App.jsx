import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/common/layout/Layout'
import HomePage from './pages/HomePage'
import PlayPage from './pages/PlayPage'
import CoinFlipPage from './pages/CoinFlipPage'
import DashboardPage from './pages/DashboardPage'
import HowToPage from './pages/HowToPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/play" element={<PlayPage />} />
          <Route path="/coinflip" element={<CoinFlipPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/howto" element={<HowToPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
