import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Outlet } from 'react-router';
import HeroSlider from '../Components/HeroSlider';

import PopularSkills from '../Components/PopularSkills';

const HomeLayout = () => {
    return (
        <div>
            <header>
                <nav>
                    <Navbar/>
                </nav>
                <section>
                    <HeroSlider/>
                </section>
                
            </header>
            
            <main className='min-h-screen  bg-[#f9d97661]'>
               <section>
                 <Outlet/>
               </section>
                <section>
                  <PopularSkills/>
                    
                </section>

            </main>
            <footer>
                <Footer/>
                
            </footer>
            
        </div>
    );
};

export default HomeLayout;