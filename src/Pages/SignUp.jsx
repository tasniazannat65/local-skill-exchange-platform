import React from 'react';
import { Link } from 'react-router';

const SignUp = () => {
    return (
       <div className="hero bg-gradient-to-r from-primary via-accent to-primary min-h-screen py-7 lg:py-0">
  <div className="hero-content flex-col lg:flex-row gap-5">
    <div className="text-center lg:text-left">
      <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold text-secondary">Join SkillHive Today</h1>
      <p className="py-6 text-lg text-gray-700">
        Create your account and start exploring skills that inspire you to learn, grow, and connect with others.
      </p>
    </div>
    <div className="card bg-base-200  w-full max-w-sm shrink-0 shadow-lg hover:shadow-2xl">
      <div className="card-body">
        <h2 className='font-bold text-lg md:text-xl lg:text-2xl text-center text-primary '>Register Now</h2>
       <form>
         <fieldset className="fieldset">
          <label className="label text-gray-800 font-medium text-lg">Name</label>
          <input type="text" name='name' className="input text-gray-400 w-full" placeholder="Enter Your Name" />
          <label className="label text-gray-800 font-medium text-lg">Photo URL</label>
          <input type="text" name='photo' className="input text-gray-400 w-full" placeholder="Photo URL" />
          <label className="label text-gray-800 font-medium text-lg">Email</label>
          <input type="email" name='email' className="input text-gray-400 w-full" placeholder="example@gmail.com" />
          <label className="label text-gray-800 font-medium text-lg">Password</label>
          <input type="password" name='password' className="input text-gray-400 w-full" placeholder="*******" />
        
          <button className="btn bg-gradient-to-r from-primary to-accent  hover:from-orange-600 hover:to-yellow-500 text-white font-semibold text-lg mt-4 hover:scale-105 transition-transform duration-200">Register</button>
        </fieldset>
       </form>
       <p className='text-neutral text-lg'>Already have an account? Please <Link  to='/auth/login' className='underline text-primary hover:text-yellow-500 font-medium'>Login</Link></p>
      </div>
    </div>
  </div>
</div>
    );
};

export default SignUp;