import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    
      <div className='py-6 flex justify-between items-center px-10 bg-(--c1)'>
                  <Link to='/' className='font-medium text-2xl'>MediaSearch</Link>
                  <div className='flex gap-5 items-center'>
                      <Link className='text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-4 py-2' to={'/'}>Search</Link>
                      <Link className='text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-4 py-2' to={'/collection'}>Collection</Link>
                  </div>
              </div>
    
  )
}

export default Navbar
