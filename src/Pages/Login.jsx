import React from 'react';
import { Link } from 'react-router';

const Login = () => {
    return (
              <div className="hero bg-gradient-to-r from-primary via-accent to-primary min-h-screen">
  <div className="hero-content flex-col lg:flex-row gap-5">
    <div className="text-center lg:text-left">
      <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold text-secondary">Welcome Back to SkillHive</h1>
      <p className="py-6 text-lg text-gray-700">
           Log in to continue learning, sharing, and growing your favorite skills. </p>
    </div>
    <div className="card bg-base-200  w-full max-w-sm shrink-0 shadow-lg hover:shadow-2xl">
      <div className="card-body">
        <h2 className='font-bold text-lg md:text-xl lg:text-2xl text-center text-primary '>Login Now</h2>
       <form>
         <fieldset className="fieldset">
          <label className="label text-gray-800 font-medium text-lg">Email</label>
          <input type="email" name='email' className="input text-gray-400 w-full" placeholder="example@gmail.com" />
          <label className="label text-gray-800 font-medium text-lg">Password</label>
          <input type="password" name='password' className="input text-gray-400 w-full" placeholder="*******" />
          <div><a className="link link-hover text-gray-800 font-medium text-lg">Forgot password?</a></div>
          <button className="btn bg-gradient-to-r from-primary to-accent hover:from-orange-600 hover:to-yellow-500 text-white font-semibold text-lg mt-4 hover:scale-105 transition-transform duration-200">Login</button>
        </fieldset>
       </form>
       <p className='text-neutral text-lg'>Don't have an account? Please <Link  to='/auth/signup' className='underline text-primary hover:text-yellow-500 font-medium'>Register</Link></p>
      </div>
    </div>
  </div>
</div>
    );
};

export default Login;