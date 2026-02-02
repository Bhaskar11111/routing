import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import Men from './pages/Men'
import Women from './pages/Women'
import Random from './pages/Random'
import Courses from './pages/Courses'
import Details from './pages/Details'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'


const App = () => {
  return (
    <>
    <div className="w-full h-screen bg-zinc-900">
      <Navbar/>
      <Routes>

        {/* {Basic routing} */}
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/product' element={<Product/>}>
        </Route>
        <Route path='/courses' element={<Courses/>}></Route>

        {/* {Nested routing} */}
        <Route path='/product/men' element={<Men/>}></Route>
        <Route path='/product/women' element={<Women/>}></Route>

        {/* {Dynamic routing} */}
        <Route path='/courses/:id' element={<Random/>}></Route>
        <Route path='/courses/:id/details' element={<Details/>}></Route>

        {/* {Not Found routing} */}
        <Route path='/*'element={<NotFound/>}></Route>
      </Routes>

      
          </div>
    </>
  )
}

export default App
