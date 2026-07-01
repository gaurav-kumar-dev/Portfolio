import React from 'react'
import { Routes} from 'react-router-dom'
import { Route} from 'react-router-dom'
import Home from './Components/Home'
import MyProject from './Components/MyProject'
import About from './Components/About'
import Navbar from './Components/Navbar'

export default function App() {
  return (
    <>
    
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/project' element={<MyProject/>}/>
      <Route path='/about' element={<About/>}/>
    </Routes>
    </>
  )
}
