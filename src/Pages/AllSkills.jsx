import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Link, useLoaderData } from 'react-router';
import SkillsCard from '../Components/SkillsCard';
import Container from '../Components/Container';
import { FaArrowLeft } from 'react-icons/fa';


const AllSkills = () => {
    const skillsData = useLoaderData()
   
    return (
        <div className='bg-[#f9d97661]'>
            <header>
                <nav>
                    <Navbar/>
                </nav>
            </header>
            <main>
               <Container>
                <section>
                    <h2 className='text-2xl md:text-3xl lg:text-4xl inter-font font-bold text-secondary text-center pt-8 pb-4'>Explore Every Skill on <span className='text-primary'> SkillHive</span> </h2>
                    <p className='font-semibold text-lg text-center text-gray-400'>Discover all the skills our community offers. Learn, grow, and master something new today.</p>
                </section>
                 <section className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-10'>
                    {
                        skillsData.map(skill=> <SkillsCard key={skill.skillId} skill={skill}></SkillsCard>)
                    }

                </section>
             <section>
                    <div className='text-center pb-10'>
                    <Link to='/' className='btn rounded-full text-lg bg-base-100 border-2 text-primary font-medium py-3 px-6  border-primary'><FaArrowLeft /> Back to Home </Link>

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