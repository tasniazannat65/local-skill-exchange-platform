import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Outlet, useNavigation } from 'react-router';
import HeroSlider from '../Components/HeroSlider';

import PopularSkills from '../Components/PopularSkills';
import LoadingSpinner from '../Components/LoadingSpinner';
import TopRatedProviders from '../Components/TopRatedProviders';

const HomeLayout = () => {
    const {state} = useNavigation();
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
                {
                    state === 'loading' ? <LoadingSpinner/> : <Outlet/>
                }
               </section>
                <section>
                  <PopularSkills/>
                    
                </section>
                <section>
                    <TopRatedProviders/>
                </section>

            </main>
            <footer>
                <Footer/>
                
            </footer>
            
        </div>
    );
};

export default HomeLayout;