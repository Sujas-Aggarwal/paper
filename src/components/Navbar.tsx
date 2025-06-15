import React from 'react'
import LeftMenu from './LeftMenu'
import RightMenu from './RightMenu'

function Navbar() {
  return (
    <div className='fixed w-full top-0 left-0 flex justify-between p-4 items-center'>
        <LeftMenu/>
        <RightMenu/>
    </div>
  )
}

export default Navbar