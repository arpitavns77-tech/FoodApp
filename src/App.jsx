import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './assets/components/Navbar'
import Cake from './assets/components/Cake'
import Home from './assets/components/Home'
import Food from './assets/components/Food'
import Contect from './assets/components/Contect'
import Footer from './assets/components/Footer'
import About from './assets/components/About'

const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Food" element={<Food />} />
        <Route path="/Cake" element={<Cake />} />
        <Route path="/Contect" element={<Contect />} />
        <Route path="/Contect" element={<Contect />} />
      </Routes>
      <Footer/>
      <About/>
    </div>
  )
}

export default App