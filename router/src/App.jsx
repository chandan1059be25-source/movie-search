import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { Routes,Route,Link } from 'react-router'
import Home from './Home'
import About from './About'

function App() {

  return (
    <>
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Routes>
      <Route path="/"element={<Home/>}/>
      <Route path="/about"element={<About/>}/>

     
    </Routes>
      
    </>
  )
}

export default App
