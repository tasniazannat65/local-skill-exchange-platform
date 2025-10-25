import React, { useContext } from 'react';
import Container from '../Components/Container';
import { AuthContext } from '../Provider/AuthContext';
import { Link } from 'react-router';


const MyProfile = () => {
   const {user} = useContext(AuthContext);
  
    return (
        <div className='py-10 bg-gradient-to-br from-orange-300 via-amber-300 to-yellow-200 '>
       
           
           <Container>
            
              <div className='text-center'>
                <title>SkillHive Exchange Platform || My Profile</title>
                <h1 className='text-3xl font-bold text-secondary'>My Profile</h1>
                <p className='text-gray-500 mt-2 font-semibold text-lg'>View and update your profile information.</p>
              </div>
              
                    
                    <div className='bg-white mx-auto my-10 w-[400px] md:[500px] lg:w-[600px]  flex flex-col p-8 justify-center items-center rounded-2xl shadow-lg hover:shadow-2xl'>
                        
                           {
                               user ? (
                           <>
                           <div className='flex flex-col justify-center items-center  mb-6'>
                           <img src={user?.photoURL || ''} alt="User" className='w-28 h-28 rounded-full border-4 border-amber-500 mb-4 shadow-lg'/>
                           <h2 className='text-3xl font-bold text-gray-800'>{user?.displayName || ''}</h2>
                           <p className='text-gray-600 mt-1'>{user.email}</p>
                           </div> 
                             <Link to='/profileLayout/profile-update' className='btn w-full text-lg  py-7 bg-gradient-to-r from-orange-400 to-yellow-500 text-white font-semibold rounded-lg shadow-md hover:scale-105 transform transition-transform duration-200'>Update Profile</Link>
                                   
                                   
                                   
                                   </>
                               ) : (
                                   <>
                                   <div className='flex flex-col justify-center items-center  mb-6'>
                                       
                                   <h2 className='text-3xl font-bold text-gray-800'>Guest Profile</h2>
                                   <p className='text-gray-600 mt-1'>You are not logged in. Please log in to view your profile</p>
                                   </div>
                                   <Link to='/auth/login' className='btn w-full text-lg  py-7 bg-gradient-to-r from-orange-400 to-yellow-500 text-white font-semibold rounded-lg shadow-md hover:scale-105 transform transition-transform duration-200'>Go to Login</Link>
                                   
                                   
                                   
                                   
                                   </>
                               )
                           }
                    
                    
                    </div>
                   
 </Container>
                </div>

          
               
              
               
                    
                
            
        
    );
};

export default MyProfile;