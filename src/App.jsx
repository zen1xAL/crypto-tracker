import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import CoinPage from './pages/CoinPage';

function App() {
  return (
    <div className="min-h-screen bg-bg-main text-text-primary font-sans transition-colors duration-300">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/coin/:id" element={<CoinPage />} />
      </Routes>
    </div>
  )
}

export default App;