import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Outlet, useNavigation } from 'react-router';

import LoadingSpinner from '../Components/LoadingSpinner';

const HomeLayout = () => {
    const {state} = useNavigation();
    return (
        <div>
            <header>
                <nav>
                    <Navbar/>
                </nav>
                
                
            </header>
            
            <main className='min-h-screen  bg-[#f9d97624]'>
               <section>
                {
                    state === 'loading' ? <LoadingSpinner/> : <Outlet/>
                }
               </section>
                
               

            </main>
            <footer>
                <Footer/>
                
            </footer>
            
        </div>
    );
};

export default HomeLayout;