import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/home';
import About from './pages/about';
import Menu from './components/menu';
import './App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Menu />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
        </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;
