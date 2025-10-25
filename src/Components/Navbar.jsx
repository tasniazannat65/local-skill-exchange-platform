import React, { useContext } from 'react';

import MyLink from './MyLink';
import { Link, Links, NavLink } from 'react-router';
import Container from './Container';
import logo from '../assets/logo1.png'
import { AuthContext } from '../Provider/AuthContext';
import { toast } from 'react-toastify';
import { FaCircleUser } from "react-icons/fa6";

const Navbar = () => {
  const {user,setUser, signOutUser} = useContext(AuthContext);

  const handleSignOut = ()=>{
    signOutUser()
    .then(()=>{
      toast.success('Logged out successfully!')
      setUser(null);
    })
    .catch(error=>{
      toast.error(error.message);
    })
  }
    return (
       <div className="navbar bg-base-100 py-2 md:py-4 lg:py-6 ">
 <Container>
     <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost md:hidden lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow">
            <li className=' font-semibold text-secondary'><NavLink to='/'>Home</NavLink></li>
            <li className=' font-semibold text-secondary'><NavLink to='/profileLayout/profile'>Profile</NavLink></li>
              <Link to={'/auth/signup'}><button className='btn btn-primary text-primary-content font-semibold text-lg rounded-md w-full'>Sign Up</button></Link>
       
      </ul>
    </div>
    <Link to='/' className='flex  gap-2 items-center'>
      <img src={logo} alt="logo" className='w-6 h-6 lg:w-10 lg:h-10' />
      <span className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-primary to-[#E0C36A] bg-clip-text text-transparent">SKILLHIVE</span>

    </Link>
  </div>
  <div className='navbar-end  space-x-5 '>
    <div className="hidden md:flex lg:flex items-center">
    <ul className=" menu-horizontal px-1 space-x-5">
     <li>
        <MyLink to='/'>Home</MyLink>
        
     </li>
     <li>
        <MyLink to='/profileLayout/profile'>Profile</MyLink>
     </li>
    </ul>
    
  </div>
  <div className='relative group'>
    {
      user && user?.photoURL ? (<>
      <img src={user?.photoURL} alt={user?.displayName || 'User'} className='w-6 h-6 md:w-7 md:h-7 lg:w-10 lg:h-10 rounded-full border-2 border-secondary object cover cursor-pointer' />
      <div className='absolute left-1/2 -translate-x-1/2 bottom-[-35px] bg-primary text-white text-sm px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap z-50'>{user?.displayName || 'Unknown User'}</div>
      </>) : <FaCircleUser className='w-6 h-6 md:w-7 md:h-7 lg:w-10 lg:h-10' />
    }
    
  </div>
  
  <div className="space-x-2 md:space-x-3 lg:space-x-5 flex flex-row items-center">
    
    {
      user ? <button onClick={handleSignOut} className='btn border-2 text-primary font-semibold text-sm md:text-base lg:text-lg rounded-md border-secondary bg-base-100'>Log Out</button> : <Link to={'/auth/login'}><button className='btn border-2 text-primary font-semibold text-lg rounded-md border-secondary bg-base-100'>Login</button></Link>

    }
    <Link to={'/auth/signup'}><button className='btn btn-primary   text-primary-content font-semibold text-sm md:text-base lg:text-lg rounded-md hidden md:block lg:block  '>Sign Up</button></Link>
  </div>
  </div>
 </Container>
</div>
    );
};

export default Navbar;