import React, { Suspense } from 'react';
import Skills from '../Pages/Skills';
import Container from './Container';
import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router';
import LoadingSpinner from './LoadingSpinner';


const PopularSkills = () => {
    return (
        <div>
          <Container>
              <h2 className='text-3xl md:text-4xl lg:text-5xl inter-font font-bold text-secondary text-center pt-8 pb-4'>Popular <span className='text-primary'>Skills</span></h2>
              <p className='font-semibold text-lg text-center text-gray-400'>Explore trending skills and level up your expertise with the most sought-after courses.</p>
            <Suspense fallback={<LoadingSpinner/>}>
                <Skills/>
            </Suspense>
              <div className='text-center pb-10'>
                    <Link to='/skills' className='btn rounded-full text-lg bg-base-100 border-2 text-primary font-medium py-3 px-6  border-primary hover:scale-105 transition-transform duration-200'>View All Skills <FaArrowRight /></Link>

        </div>
          </Container>
        </div>
    );
};

export default PopularSkills;