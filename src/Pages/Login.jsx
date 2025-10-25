import React, { useContext,  useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthContext';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
    const {setUser,signInUser, signInWithGoogle, setLoading, emailRef} = useContext(AuthContext);
    const [show, setShow] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    
    

    const handleLogin = (e)=>{
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        

        signInUser(email, password)
        .then(result=>{
            setUser(result.user);
            setLoading(false);
            e.target.reset();
            toast.success('Login Successful! Ready to explore new skills on SkillHive ✨')
            navigate(`${location.state ? location.state : '/'}`)
            
        })
        .catch(error=>{
            
             if(error.code === 'auth/invalid-credential'){
                toast.error('Invalid credentials. Please try again.');
                return;

            }
            
        })
    }

    const handleGoogleSignIn = ()=>{
        signInWithGoogle()
        .then(result=>{
            setUser(result.user);
            setLoading(false);
            toast.success('Logged in with Google successfully!')
            navigate(`${location.state ? location.state : '/'}`)

        })
        .catch(error=>{
           
            toast.error(error.message)
        })
    }
    const handlePassword = (e)=>{
      e.preventDefault()
      const email = emailRef.current?.value || '';
      navigate('/forget-password',{state:{email}})
    }
    return (
              <div className="hero bg-gradient-to-tl from-orange-300 via-accent to-primary min-h-screen">
                <title>SkillHive Exchange Platform || Login</title>
  <div className="hero-content flex-col lg:flex-row gap-5">
    <div className="text-center lg:text-left">
      <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold text-secondary">Welcome Back to SkillHive</h1>
      <p className="py-6 text-lg text-gray-700">
           Log in to continue learning, sharing, and growing your favorite skills. </p>
    </div>
    <div className="card bg-base-200  w-full max-w-sm shrink-0 shadow-lg hover:shadow-2xl">
      <div className="card-body">
        <h2 className='font-bold text-lg md:text-xl lg:text-2xl text-center text-primary '>Login Now</h2>
       <form onSubmit={handleLogin}>
         <fieldset className="fieldset">
          {/* input email field */}
          <label className="label text-gray-800 font-medium text-lg">Email</label>
          <input type="email" name='email' ref={emailRef} className="input text-gray-500 w-full" placeholder="example@gmail.com" autoComplete='off' required/>
         <div className='relative'>
          {/* input password field */}
                      <label className="label text-gray-800 font-medium text-lg">Password</label>
         
                   <input type={show ? 'text' : 'password'} name='password' className="input text-gray-500 w-full" placeholder="*******" autoComplete='new-password' required />
                   <span onClick={()=>setShow(!show)} className='absolute right-2 top-10 z-50 cursor-pointer'>{show? <FaEye size={18}/> : <FaEyeSlash size={18}/>}</span>
                  </div>
          <div onClick={handlePassword}><a className="link link-hover text-gray-800 font-medium text-lg">Forgot password?</a></div>
          <button className="btn bg-gradient-to-r from-primary to-accent hover:from-orange-600 hover:to-yellow-500 text-white font-semibold text-lg mt-4 hover:scale-105 transition-transform duration-200">Login</button>
          {/* Google */}
<button onClick={handleGoogleSignIn} className="btn bg-white text-black border-[#e5e5e5] hover:scale-105 transition-transform duration-200">
  <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
  Login with Google
</button>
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