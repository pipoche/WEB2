import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/home';
import About from './pages/about';
import Menu from './components/menu';
import './App.css';
import Apropos from './pages/apropos';
import ListDeparts from './pages/listDeparts';
import Navbar from './components/navbar';

function App() {
  return (
    <div className="App">
      {/*
      <BrowserRouter>
        <Menu />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
        </Routes>
      </BrowserRouter>
      */}

      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path='/departs' element={<ListDeparts />} />
          <Route path='/apropos' element={<Apropos />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
