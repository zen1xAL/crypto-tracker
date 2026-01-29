import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="py-4 mb-8 border-b border-border bg-bg-card transition-colors duration-300">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-500 hover:text-blue-600 transition">
          Crypto Tracker
        </Link>
        
        <button 
          onClick={toggleTheme}
          className="bg-bg-secondary text-text-primary px-4 py-2 rounded-lg hover:opacity-80 transition"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
};

export default Header;