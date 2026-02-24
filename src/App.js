
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pagess/Home';
import About from './pagess/About';
import Contactes from './pagess/Contactes';
import Header from './component/Header';
import Footer from './component/Footer';
function App() {
  return (
    <BrowserRouter>
    <Header/>
    <Footer/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About />} />
        <Route path="/contants" element={<Contactes />}/>
        <Route path="/header" element={<Header/>}/>
        <Route path="/footer" element={<Footer/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
