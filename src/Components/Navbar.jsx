import React from 'react'
import { FaLeaf, FaUserCircle } from 'react-icons/fa'
import '../Style/style.css'

const Navbar = () => {
  return (
    <nav className='text-xl elms flex bg-primary items-center text-light justify-between py-4 px-5 w-full'>
        <div className='flex items-center gap-3'>
            <FaLeaf/>
            <p>NovaEdu</p>
        </div>
        <div className='text-2xl'>
            <FaUserCircle />
        </div>
    </nav>
  )
}

export default Navbar