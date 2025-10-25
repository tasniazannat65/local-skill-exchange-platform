import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Link, useLoaderData } from 'react-router';
import SkillsCard from '../Components/SkillsCard';
import Container from '../Components/Container';
import { FaArrowLeft } from 'react-icons/fa';
import { motion } from 'framer-motion';


const AllSkills = () => {
    const skillsData = useLoaderData()
    const containerVariants = {
        hidden: {},
        visible: {
            
            transition: {
                staggerChildren: 0.15,

            }
        }
    }
    const cardVariants = {
        hidden : {opacity: 0, y: 20},
        visible: {opacity: 1, y: 0, transition: {duration: 0.8}}
    
    }
   
    return (
        <div className='bg-[#f9d97624]'>
            <title>SkillHive Exchange Platform || All Skills</title>
            <header>
                <nav>
                    <Navbar/>
                </nav>
            </header>
            <main>
               <Container>
                <section className='animate__animated animate__fadeInRight'>
                    <h2 className='text-2xl md:text-3xl lg:text-4xl inter-font font-bold text-secondary text-center pt-8 pb-4 '>Explore Every Skill on <span className='text-primary'> SkillHive</span> </h2>
                    <p className='font-semibold text-lg text-center text-gray-400'>Discover all the skills our community offers. Learn, grow, and master something new today.</p>
                </section>
                 <motion.div 
                 className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-10 animate__animated animate__FadeInUp animate__slow '
                 variants = {containerVariants}
                    initial = 'hidden'
                    animate = 'visible'
                  
                    
                 
                 
                 >
                    
                    
                    {
                        skillsData.map(skill=> (
                            <motion.div key={skill.skillId} variants={cardVariants}
                            
                        
                            
                            >
                                <SkillsCard  skill={skill}></SkillsCard>

                            </motion.div>
                        ))
                    }

              
                 </motion.div>
             <section>
                    <div className='text-center pb-10'>
                    <Link to='/' className='btn rounded-full text-lg bg-base-100 border-2 text-primary font-medium py-3 px-6  border-primary hover:scale-105 transition-transform duration-200'><FaArrowLeft /> Back to Home </Link>

        </div>
             </section>

               </Container>
            </main>
            <footer>
                <Footer/>
            </footer>
            
        </div>
    );
};

export default AllSkills;