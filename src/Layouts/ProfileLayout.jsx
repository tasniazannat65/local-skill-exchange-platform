import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';

const ProfileLayout = () => {
    return (
        <div>
            <header>
                <nav>
                    <Navbar/>
                </nav>
                <main>
                    <Outlet/>
                </main>
            </header>
            <footer>
                <Footer/>
            </footer>
            
        </div>
    );
};

export default ProfileLayout;