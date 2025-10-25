import React from 'react';
import Container from './Container';
import { motion } from 'framer-motion';
import shareKnowledgeImg from '../assets/knowledge.svg'
import { Link } from 'react-router';

const JoinAsProvider = () => {
    return (
        <div className='py-12 bg-[#f9d97624]'>
            

            <Container>
                <div className='px-6 flex flex-col md:flex-row lg:flex-row items-center justify-between gap-10'>
                    <motion.div
                    className='md:w-1/2 lg:w-1/2'
                    initial={{opacity: 0, x: -50}}
                    whileInView={{opacity: 1, x: 0}}
                    transition={{duration: 0.8}}
                    viewport={{once: true}}
                    
                    
                    >
                        <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4'>Become a <span className='text-primary'>Skill Provider</span></h2>
                        <p className='text-gray-500 text-lg mb-6'>Share your knowledge, build your reputation, and empower others to learn. Join our community to mentors and make a difference!</p>
                        <ul className='mb-6 space-y-2 text-gray-700 font-medium'>
                            <li>🧠Share your experience</li>
                            <li>💰Earn by teaching your skills</li>
                            <li>🌍Connect with learners in your area</li>
                        </ul>
                        <Link to='/join-provider' className='btn bg-gradient-to-r from-orange-500 to-yellow-400 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:scale-105 transition-transform'>Join a Provider</Link>





                    </motion.div>
                    <motion.div
                    className='md:w-1/2 lg:w-1/2 flex justify-center'
                    initial={{opacity:0, x: 50}}
                    whileInView={{opacity:1, x: 0}}
                    transition={{duration: 0.8}}
                    viewport={{once: true}}
                    >
                        <img src={shareKnowledgeImg} alt="Join as provider" className='w-[80%] md:w-[70%] lg:w-[70%]' />

                    </motion.div>
                    
                </div>
            </Container>
            
        </div>
    );
};

export default JoinAsProvider;