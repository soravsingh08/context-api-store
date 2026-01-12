import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate = useNavigate()
  return (
    <div className='Home Page'>
        <h1>This is home page</h1>
        <button onClick={()=>{
            navigate("/products")
        }}>Explore Products</button>
    </div>
  )
}

export default Home