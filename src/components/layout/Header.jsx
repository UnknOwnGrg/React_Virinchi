import React from 'react'

const Header = () => {
  return (
    <>
    <div className="flex bg-slate-300 flex-col md:flex-row py-[5px]">
      <div className="logo w-full md:w-1/4 text-center text-2xl font-bold text-blue-500 cursor-pointer ">STORE FRONT</div>
      <div className="sear w-full md:w-1/2 flex bg-amber-300">
        <input type="search" className='w-full border-slate-500 bg-white' />
        <button className='px-5 bg-slate-700 text-white'>search</button>
      </div>
      <div className="icons w-full md:w-1/4 bg-purple-400">
        <button>login</button><br></br>
        <button>register</button><br />
        <button>cart</button><br />

      </div>
    </div>
    </>
      
  )
}

export default Header
