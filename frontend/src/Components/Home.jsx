import React from 'react'
import Sidebar from './Sidebar'

const Home = () => {
  return (
    <div className='flex'>
        <div className="hidden md:flex md:w-2/12">
            <Sidebar />
        </div>
        <div className="w-full md:w-10/12 bg-[#101010] text-white">
        
        </div>
    </div>
  )
}

export default Home