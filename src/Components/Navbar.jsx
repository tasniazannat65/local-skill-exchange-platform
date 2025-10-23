import React from 'react';

import MyLink from './MyLink';
import { Link, Links, NavLink } from 'react-router';
import Container from './Container';
import logo from '../assets/logo1.png'

const Navbar = () => {
    return (
       <div className="navbar bg-base-100 py-2 md:py-4 lg:py-6">
 <Container>
     <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost md:hidden lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            <li className=' font-semibold text-secondary'><NavLink to='/'>Home</NavLink></li>
            <li className=' font-semibold text-secondary'><NavLink to='profile'>Profile</NavLink></li>
       
      </ul>
    </div>
    <Link to='/' className='flex gap-2 items-center'>
      <img src={logo} alt="logo" className='w-6 h-6 lg:w-10 lg:h-10' />
      <span className="text-xl lg:text-[22px] font-bold bg-linear-to-r from-primary to-[#E0C36A] bg-clip-text text-transparent">SKILLHIVE</span>

    </Link>
  </div>
  <div className='navbar-end space-x-5'>
    <div className="hidden md:flex lg:flex">
    <ul className=" menu-horizontal px-1 space-x-5">
     <li>
        <MyLink to='/'>Home</MyLink>
        
     </li>
     <li>
        <MyLink to='/profile'>Profile</MyLink>
     </li>
    </ul>
  </div>
  <div className=" space-x-5">
    <Link to={'/auth/login'}><button className='btn border-2 text-primary font-semibold text-lg rounded-md border-secondary bg-base-100'>Login</button></Link>
    <Link to={'/auth/signup'}><button className='btn btn-primary text-primary-content font-semibold text-lg rounded-md'>Sign Up</button></Link>
  </div>
  </div>
 </Container>
</div>
    );
};

export default Navbar;