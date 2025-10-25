import React, { useContext, useEffect } from 'react';
import { AuthContext } from '../Provider/AuthContext';
import { toast } from 'react-toastify';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { useLocation } from 'react-router';


const ForgetPassword = () => {
    const {resetPassword, emailRef} = useContext(AuthContext);
    const location = useLocation()
    const receiveEmail = location.state?.email || '';
    useEffect(()=>{
        if(emailRef.current){
            emailRef.current.value = receiveEmail;
        }
    },[emailRef, receiveEmail]) 
    
    const handleForgetPassword = (e)=>{
        e.preventDefault();
        const email = emailRef.current?.value;
        
        if(!email){
            toast.warn('Please enter your email!')
            return
        }
        resetPassword(email)
        .then(()=>{
            toast.success('Check your gmail to reset password')
            window.open = ('https://mail.google.com/', '_blank');
           
             
        })
        .catch(error=>{
            toast.error(error.message)
        })
        
    }
    return (
      <div>
        <title>SkillHive Exchange Platform || Forget Password</title>
        <header>
            <nav>
                <Navbar/>
            </nav>
        </header>
        <main>
                           <div className="hero bg-base-200 min-h-screen">
          <div className="hero-content flex-col lg:flex-row gap-5">
            
            <div className="card bg-gradient-to-r  from-purple-600 to-pink-300  w-[500px] max-w-sm shrink-0 shadow-lg hover:shadow-2xl">
              <div className="card-body">
                <h2 className='font-bold text-lg md:text-xl lg:text-2xl text-center text-white '>Forget Password</h2>
               <form onSubmit={handleForgetPassword}>
                 <fieldset className="fieldset">
                  <label className="label text-white font-semibold text-lg">Email</label>
                  <input type="email" name='email' ref={emailRef} className="input text-gray-500 w-full" placeholder="example@gmail.com" required/>
                 
                  <button type='submit' className="btn bg-gradient-to-r from-indigo-500 to-purple-400 hover:from-indigo-700  hover:to-purple-500 text-white font-semibold text-lg mt-4 hover:scale-105 transition-transform duration-200">Reset Password</button>
                 
      
                </fieldset>
               </form>
              </div>
            </div>
          </div>
        </div>
        </main>
        <footer>
            <Footer/>
        </footer>
      </div>
    );
};

export default ForgetPassword;