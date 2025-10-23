import React, { useContext, useRef } from 'react';
import { AuthContext } from '../Provider/AuthContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

const UpdateProfile = () => {
    const {user, updateUserProfile} = useContext(AuthContext)
    const navigate = useNavigate()
    const nameRef = useRef(null);
    const photoRef = useRef(null);
    const handleProfileUpdate = (e)=>{
        e.preventDefault()
        const name = nameRef.current?.value;
        const photo = photoRef.current?.value;
         updateUserProfile({
                        displayName: name,
                        photoURL: photo
                    })
                    .then(()=>{
                          
                    toast.success('Profile update successfully')
                    navigate('/profileLayout/profile')
        
                    })
                    .catch(error=>{
                        toast.error(error.message);
                    })

    }
    
    return (
              <div className="hero bg-base-300 min-h-screen py-7 lg:py-0">
  <div className="hero-content flex-col  gap-5">
    <div className='text-center mb-5'>
        <h1 className='text-3xl font-bold text-accent mb-3'>Update Your Profile</h1>
        <p className='text-lg font-semibold text-gray-500'>    Edit your name and profile picture. Keep your account information up to date for a better experience.
</p>
    </div>
    
    <div className="card bg-base-200  w-full max-w-sm shrink-0 shadow-lg hover:shadow-2xl">
      <div className="card-body">
        <h2 className='font-bold text-lg md:text-xl lg:text-2xl text-center text-primary '>Update Profile</h2>
       <form onSubmit={handleProfileUpdate}>
         <fieldset className="fieldset">
          <label className="label text-gray-800 font-medium text-lg">Name</label>
          <input type="text" name='name' ref={nameRef} defaultValue={user?.displayName} className="input text-gray-500 w-full" placeholder="Enter Your Name" required />
          <label className="label text-gray-800 font-medium text-lg">Photo URL</label>
          <input type="text" name='photo'ref={photoRef} defaultValue={user?.photoURL} className="input text-gray-500 w-full" placeholder="Photo URL" required/>
          <button type='submit' className='w-full btn bg-accent text-white text-lg font-semibold'>Save</button>
        
        
     
        </fieldset>
       </form>
      </div>
    </div>
  </div>
</div>
    );
};

export default UpdateProfile;