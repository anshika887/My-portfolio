import React from 'react'
import { Routes, Route } from "react-router-dom"
import Home from './pages/Home'
import Navbar from './assets/components/Navbar'
import Hero from './assets/components/Hero'
import About from './assets/components/About'
import Skills from './assets/components/Skills'
import Project from './assets/components/Project'
import Footer from './assets/components/Footer'
import Contact from './assets/components/Contact'
 const App = () => {
  return (
    <div>
        <Hero />
        <About />
        <Skills/>
        <Navbar/>
        <Contact/>
         <Project/>
         <Footer/>
      <Routes>     
        <Route path='/' element={<Home />} />
      </Routes>
    </div>
  );
}

export default App