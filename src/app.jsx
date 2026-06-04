import react from 'react'
import Header from './Components/Header'
import Footer from './Components/Footer'
import { Routes,Route, Router } from 'react-router-dom'
import Home from './Components/Home';
import About from './Pages/Aboutpage';
import Contact from './Components/Contact';
import Price from './Components/Price'
import Paypage from './Components/Paypage';

function App() {
 return (
  <>
    <Header />
  <Routes>
    <Route path='/' element={<Home />}/>
     <Route path='/About' element={<About />}/>
      <Route path='/Contact' element={<Contact />}/>
      <Route path='/Price' element={<Price/>}/>
      <Route path='/Pay' element={<Paypage/>}/>
  </Routes>
    
    <Footer />
  </>
)
}

export default App