import React, { useEffect, useState } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Link, useLoaderData, useParams } from 'react-router';
import SkillDetailsCard from '../Components/SkillDetailsCard';
import Container from '../Components/Container';
import { FaArrowLeft } from 'react-icons/fa';

const SkillDetails = () => {
    const data = useLoaderData()
   const {id} = useParams()
  
   const [skills, setSkills] = useState({});
   useEffect(()=>{
    const skillDetailsFind = data.find(skill=> skill.skillId === Number(id));
    setSkills(skillDetailsFind);
   },[id, data])
    return (
        <div>
            <title>SkillHive Exchange Platform || Skill-Details</title>
            <header>
                <nav>
                    <Navbar/>
                </nav>
            </header>
            <main className='bg-[#f9d97661]'>
                <section className='py-10'>
                    <Container>
                     <div className='text-center py-7'>
                           <Link to='/skills' className='btn bg-linear-to-r from-primary to-accent rounded-full p-6  text-white font-semibold text-lg hover:scale-105 transition-transform duration-200 '><FaArrowLeft />Explore More Skills</Link>
                     </div>
                    <h2 className='font-bold text-2xl md:3xl lg:4xl text-secondary text-center lg:text-left mb-5'>Explore Skill Details</h2>

                    <SkillDetailsCard skills={skills}></SkillDetailsCard>
                    
                </Container>
                </section>

            </main>
            <footer>
                <Footer/>
            </footer>
            
        </div>
    );
};

export default SkillDetails;