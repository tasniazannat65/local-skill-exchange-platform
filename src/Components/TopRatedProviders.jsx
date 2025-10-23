import React, { useEffect, useState } from 'react';
import Container from './Container';
import { FaStar } from 'react-icons/fa';
import { motion } from "framer-motion";



const TopRatedProviders = () => {
    const [providers, setProviders] = useState([]);
    useEffect(()=>{
        fetch('/providerData.json')
        .then(res=>res.json())
        .then(providerData => setProviders(providerData))
    },[])
    return (
        <div className='py-8'>
            <div className='text-center mb-10'>
                <h2 className='text-2xl md:text-4xl lg:text-5xl font-bold text-secondary'>Top Rated Providers</h2>
                <p className='text-gray-500 text-xl font-semibold mt-2'>Discover Our best performing experts and mentors</p>

            </div>
           <Container>
             <div className=' overflow-hidden relative w-full'>
                <motion.div
                className='flex gap-6'
                animate={{x: ['0%', '-100%']}}
                transition={{
                    repeat: Infinity,
                    duration: 25,
                    ease: 'linear'
                }}
                
                
                >
                      {
                    providers.concat(providers).map(provider=>(
                        <div key={provider.id} className='bg-white w-64 shrink-0 shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition'>
                            <img src={provider.image} alt={provider.providerName} className='w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-orange-300' />
                            <h3 className='text-xl font-semibold text-gray-800'>{provider.providerName}</h3>
                            <p className='text-orange-500 font-medium'>{provider.skillName}</p>
                            <div className='flex justify-center items-center mt-2 text-yellow-400'>
                                <FaStar/>
                                <span className='ml-1 text-gray-700 font-semibold'>{provider.rating}</span>
                            </div>
                            <p className='text-gray-500 mt-3 text-sm'>{provider.description}</p>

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





















 

