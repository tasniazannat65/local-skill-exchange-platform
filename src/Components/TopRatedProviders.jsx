import React, { useEffect, useState } from 'react';
import Container from './Container';
import { FaStar } from 'react-icons/fa';
import { motion, useAnimation } from 'framer-motion';
import { Link } from 'react-router';




const TopRatedProviders = () => {
    const [providers, setProviders] = useState([]);
    const controls = useAnimation();
    useEffect(()=>{
        fetch('/providerData.json')
        .then(res=>res.json())
        .then(providerData => setProviders(providerData))
    },[])
    useEffect(()=>{
        controls.start({
            x: ['0%', '-50%'],
            transition: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 25,
                ease: 'linear'
            }
        })
    },[controls])
    return (
        <div className='py-6'>
            <div className='text-center mb-10'>
                <h2 className='text-2xl md:text-4xl lg:text-5xl font-bold text-secondary'>Top Rated <span className='text-primary'>Providers</span></h2>
                <p className='text-gray-500 text-lg font-semibold mt-2'>Discover Our best performing experts and mentors</p>

            </div>
           <Container>
             <div className=' overflow-hidden relative w-full '>
                <motion.div
                className='flex gap-6'
                animate={controls}
               
               onHoverStart={()=>controls.stop()}
               onHoverEnd={()=>controls.start({
                x: ['0%', '-50%'],
                  transition: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 25,
                ease: 'linear'
            }

               })}
                
                >
                             {
                    providers.concat(providers).map((provider, index)=>(
                        <div key={`${provider.id} - ${index}`} className='bg-white w-64 shrink-0 shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition'>
                            <img src={provider.image} alt={provider.providerName} className='w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-orange-300' />
                            <h3 className='text-xl font-semibold text-gray-800'>{provider.providerName}</h3>
                            <p className='text-orange-500 font-medium'>{provider.skillName}</p>
                            <div className='flex justify-center items-center mt-2 text-yellow-400'>
                                <FaStar/>
                                <span className='ml-1 text-gray-700 font-semibold'>{provider.rating}</span>
                            </div>
                            <p className='text-gray-500 mt-3 text-sm'>{provider.description}</p>
                            <Link to={`/provider-details/${provider.id}`} className='btn mt-4 bg-amber-600 text-white hover:bg-amber-400'>View Details</Link>
                    

                        </div>
                    ))
                }


                </motion.div>
               
             
              
              


            </div>
           </Container>
            
        </div>
    );
};

export default TopRatedProviders;





















 

