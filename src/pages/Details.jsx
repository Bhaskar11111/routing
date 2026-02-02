import React from 'react'
import { useParams } from 'react-router-dom'

const Home = () => {
    const param=useParams()
    console.log(param);
    
  return (
    <div>
      <h1 className='text-3xl text-white font-bold ml-10 p-10'>{param.id} Course Details Page</h1>
    </div>
  )
}

export default Home
