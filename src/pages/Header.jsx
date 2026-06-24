import React from 'react'
import LOGO from "../assets/logo.png"

import { NavLink } from 'react-router-dom'
const Header = () => {
  const navLinkClass = ({ isActive }) =>
  `font-bold text-xl transition-all duration-300 ${
    isActive 
      ? "text-blue-600 scale-[1.1]" 
      : "text-black hover:text-blue-600 hover:scale-[1.1]"
  }`;
  return (
    <div>
      <div className='flex items-center justify-center gap-25'>
        <img src={LOGO} alt="" />
        <button className='w-[200px] h-[40px]  bg-blue-600 text-white'>оставить заявку</button>
      </div>

      <div className=' max-w-[1300px] w-full  mx-auto px-5'>

        <nav className='  flex items-center justify-between  mt-20 '>

<NavLink  className={navLinkClass} to={"/"}>о бренде</NavLink>
<NavLink  className={navLinkClass} to={"/product"}>продукциИ</NavLink>
<NavLink  className={navLinkClass} to={"/prem"}>преимущества</NavLink>
<NavLink  className={navLinkClass} to={"/club"}>открыть клуб</NavLink>
<NavLink  className={navLinkClass} to={"/contact"}>контакты</NavLink>


        </nav>

      </div>


      
  
    </div>
  )
}

export default Header