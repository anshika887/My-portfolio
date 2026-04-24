import React, { useState } from 'react' 

const Navbar = () => {
  const [nav, setNav] = useState(false) 

  const handleNav = () => {
    setNav(!nav)
  }

  return (
    <nav className='fixed top-0 left-0 w-full z-50 bg-neutral-800 backdrop-blur-sm py-4 px-8 shadow-lg'>
      <div className='container mx-auto flex justify-between items-center'> 
        <div>
          <a href="#" className='text-3xl font-bold text-white'>
            My<span className='text-purple-300'>Portfolio.</span>
          </a>
        </div>

        {/* Desktop Menu */}
        <div className='hidden md:flex space-x-10'>
          <a href="#about" className='text-white/80 hover:text-purple-300'>Home</a>
          <a href="#About" className='text-white/80 hover:text-purple-300'>About</a>
          <a href="#Skills" className='text-white/80 hover:text-purple-300'>Skills</a>
          <a href="#contact" className='text-white/80 hover:text-purple-300'>Contact</a>
          <a href="#project" className='text-white/80 hover:text-purple-300'>Projects</a>
           
        </div>

        {/* Hamburger Icon */}
        <div onClick={handleNav} className='md:hidden text-white cursor-pointer z-50'>
          {nav ? '✕' : '☰'} 
        </div>

        {/* Mobile Menu */}
        <div className={`fixed left-0 top-0 w-full h-screen bg-black transition-transform duration-300 ${nav ? 'translate-y-0' : '-translate-y-full'} md:hidden`}>
          <ul className='flex flex-col items-center justify-center h-full space-y-10'>
            <li><a onClick={handleNav} href="#about" className='text-2xl text-white'>Home</a></li>
            <li><a onClick={handleNav} href="#About" className='text-2xl text-white'>About</a></li>
            <li><a onClick={handleNav} href="#Skills" className='text-2xl text-white'>Skills</a></li>
            <li><a onClick={handleNav} href="#contact" className='text-2xl text-white'>Contact</a></li>
             <li><a onClick={handleNav} href="project" className='text-2xl text-white'>Projrcts</a></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar