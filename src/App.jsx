import CompaniesPage from './components/CompaniesPage';
import Home from './components/Home';
import ThemeToggle from './components/ThemeToggle';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="fixed top-4 right-4">
        <ThemeToggle />
      </div>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/companies' element={<CompaniesPage/>}/>
      </Routes>
    </Router>
    
  );
}

export default App;
