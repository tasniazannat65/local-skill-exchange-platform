import React, { Suspense } from 'react';
import Skills from '../Pages/Skills';
import Container from './Container';

const PopularSkills = () => {
    return (
        <div>
          <Container>
              <h2 className='text-3xl md:text-4xl lg:text-5xl inter-font font-bold text-secondary text-center pt-8 pb-4'>Popular <span className='text-primary'>Skills</span></h2>
              <p className='font-semibold text-lg text-center text-gray-400'>Explore trending skills and level up your expertise with the most sought-after courses.</p>
            <Suspense fallback={'loading....'}>
                <Skills/>
            </Suspense>
          </Container>
        </div>
    );
};

export default PopularSkills;