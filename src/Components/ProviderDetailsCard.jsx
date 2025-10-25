import React from 'react';
import { FaArrowLeft, FaStar } from 'react-icons/fa';
import { Link } from 'react-router';
import Container from './Container';
import { motion } from 'framer-motion';
import { MdWork, MdEmail } from "react-icons/md";
import { IoLocation } from "react-icons/io5";
import { FaPhoneFlip } from "react-icons/fa6";
import { MdOutlineBusinessCenter } from "react-icons/md";




const ProviderDetailsCard = ({provider}) => {
    console.log(provider)
    return (
        <div className='bg-gradient-to-r from-amber-100 via-orange-100 to-yellow-50 py-10'>
           <Container>
             <Link to='/' className='flex items-center gap-2 text-secondary font-semibold hover:text-primary transition mb-6 text-lg'>
            <FaArrowLeft/>Back to Home

            </Link>



            <motion.div initial={{opacity: 0, y: 50}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6, ease: 'easeOut'}}
            className='bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row lg:flex-row items-center gap-10'
            >
                <motion.img
                src={provider.image}
                alt={provider.providerName}
                initial={{scale: 0.8, opacity: 0}}
                animate={{scale: 1, opacity: 1}}
                transition={{duration: 0.6}}
                className='w-56 h-56 object-cover overflow-hidden rounded-full border-8 border-orange-300 shadow-xl'
                
                />
                <div className='flex-1 text-center md:text-left lg:text-left space-y-4'>
                    <h2 className='text-3xl font-bold text-gray-700 mb-2'>{provider.providerName}</h2>
                    <p className='text-xl text-orange-500 font-semibold mb-3'>{provider.skillName}</p>
                    <div className=' text-gray-700 font-medium text-sm md:text-base lg:text-lg flex justify-center md:justify-normal lg:justify-items-normal items-center md:text-left lg:text-left gap-2'>
                    <FaStar color='orange' size={20}/> <span>{provider.rating} / 5.0</span>
                </div>
                <p className='font-semibold text-sm md:text-base lg:text-lg text-gray-700 flex  items-center gap-1'>
                 <MdOutlineBusinessCenter /> Experience: <span className='text-gray-500'>{provider.experience}</span>
                </p>
                <p className='font-semibold text-sm md:text-base lg:text-lg text-gray-700 flex  items-center gap-1'> <MdWork />Previous Workplace: <span className='text-gray-500'>{provider.previousWorkplace}</span></p>
                <p className='font-semibold text-sm md:text-base lg:text-lg text-gray-700 flex items-center gap-1'><IoLocation />Address: <span className='text-gray-500'>{provider.address}</span></p>
                <p className='font-semibold text-sm md:text-base lg:text-lg text-gray-700 flex items-center gap-1'><MdEmail />Email: <span className='text-gray-500'>{provider.email}</span></p>
                <p className='font-semibold text-sm md:text-base lg:text-lg text-gray-700 flex items-center gap-1'><FaPhoneFlip />
                 Contact: <span className='text-gray-500'>{provider.phone}</span></p>
                    <button className='btn bg-gradient-to-r from-orange-400 to-yellow-500 text-white font-semibold rounded-lg px-8 py-3 shadow-md text-lg hover:scale-105 transition-transform duration-200'>Contact {provider.providerName}</button>

                </div>
             
                



            </motion.div>
           </Container>
            
        </div>
    );
};

export default ProviderDetailsCard;








