import React from 'react'
import Men from '../pages/Men'
import Women from '../pages/Women'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      <h1 className='text-3xl text-white font-bold ml-10 p-10'>Product Page</h1>
      <Link className='font-semibold text-xl ml-20 text-white underline' to='/product/men'>Men</Link>
      <Link className='font-semibold text-xl ml-20 text-white underline' to='/product/women'>Women</Link>
    </div>
  )
}

export default Home
