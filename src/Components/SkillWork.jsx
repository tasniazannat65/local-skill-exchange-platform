
import React from 'react';
import Container from './Container';
import { FaCalendarCheck, FaSearch, FaStar, FaUserPlus } from "react-icons/fa";
import { motion } from 'framer-motion';
import { Link } from 'react-router';

const SkillWork = () => {
  const steps = [
    {
      id: 1,
      title: 'Sign Up',
      description: 'Create your account to start exchanging skills with the community.',
      icon: <FaUserPlus/>
    },
    {
      id: 2,
      title: 'Browse Skills',
      description: 'Explore various skills offered by local experts and providers.',
      icon: <FaSearch/>
    },
    {
      id: 3,
      title: 'Book & Learn',
      description: 'Schedule sessions, attend classes, and gain new knowledge easily.',
      icon: <FaCalendarCheck/>
    },
    {
      id: 4,
      title: 'Review & Share',
      description: 'Give feedback and share your experience to help others learn.',
      icon: <FaStar/>
    }

  ]

  const containerVariants = {
    hidden: {},
    visible: {transition: {staggerChildren: 0.3}},
  }
  const cardVariants = {
    hidden: {opacity: 0, y: 40},
    visible: {opacity: 1, y: 0},
  }


  return (
    <div className='py-20 bg-gray-50'>
      <Container>
        <div className='px-4 text-center'>
          <h2 className='text-3xl md:text-4xl lg:text-5xl mb-4 text-secondary font-bold'>How It <span className='text-primary'>Works</span></h2>
          <p className='text-gray-600 text-lg mb-12 font-semibold'>Follow these simple steps to exchange skills locally and grow together.</p>
        
          <motion.div
          className='relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10'
          variants = {containerVariants}
          initial= 'hidden'
          whileInView = 'visible'
          viewport={{once: true, amount: 0.3}}
          
          >
            <div className='hidden md:block lg:block absolute top-1/2 left-0 right-0 h-1 bg-gray-300 z-0'></div>
            {
              steps.map((step)=>(
                <motion.div 
                key={step.id}
                className='bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 relative z-10'
                variants={cardVariants}
                
                
                >
                  <motion.div
                  className='text-5xl mb-4 text-primary'
                  animate={{rotate: [0, 360]}}
                  transition={{repeat: Infinity, duration: 3, ease: 'linear'}}
                  
                  >
                    {step.icon}




                  </motion.div>
                  <h3 className='text-xl font-semibold mb-2'>{step.title}</h3>
                  <p className='text-gray-500 text-sm'>{step.description}</p>


                </motion.div>
              ))
            }

          </motion.div>
          <motion.div
          className='mt-12'
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.8}}
          
          >
            <Link to='/auth/signup' className='inline-block bg-primary text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-secondary hover:scale-105 transition-transform duration-300'>
            Get Started
            
            </Link>

          </motion.div>

        </div>
      </Container>
      
    </div>
  );
};

export default SkillWork;







   




