import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <div className="w-full p-4 bg-red-700/60 font-semibold text-white flex items-center justify-between">
        <h1>Navbar</h1>
        <div className="flex gap-3">
            <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
            <Link to='/product'>Product</Link>
            <Link to='/courses'>Courses</Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar
