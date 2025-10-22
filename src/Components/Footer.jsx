import React from 'react';
import Container from './Container';
import { FaFacebook,  FaTwitter } from 'react-icons/fa6';
import { FaInstagram } from 'react-icons/fa';
import { SiLinkedin } from 'react-icons/si';

const Footer = () => {
    return (
         <footer className='bg-[#030337] inter-font'>
             <Container>
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 py-8 md:py-10 lg:py-12 gap-y-10 lg:gap-y-0'>
             
                <div className='w-[320px] h-[180px] space-y-3'>
                    <h3 className='font-bold text-2xl text-white'>SKILLHIVE</h3>
                    <p className='text-[#A1A1AA]'>SkillHive connects local learners and providers, letting users offer, discover, and trade skills from music and languages to coding and wellness through interactive, rated experiences.


                </p>
                </div>
                <div className='lg:ml-24 space-y-3'>
                    <h3 className='text-xl font-medium text-white'>Contact Us</h3>
                    <div className='text-[#A1A1AA] space-y-3'>
                        <p>Email: info@skillhive.com</p>
                        <p>Phone: +880 1345 602910</p>
                       <p>Address: Dhaka, Bangladesh</p>
                    </div>
                </div>
                
                <div className='space-y-3 lg:ml-24'>
                    <h3 className='text-xl font-medium text-white'>Information</h3>
                     <ul className='text-[#A1A1AA] space-y-3'>
                        <li>Privacy Policy</li>
                        <li>Terms & Conditions</li>
                        <li>Join Us</li>
                    </ul>
                </div>
                 <div className='space-y-3 lg:ml-20'>
                    <h3 className='text-xl font-medium text-white'>Social Links</h3>
                     <div className='flex gap-3'>
                        <FaFacebook color='white' size={24} />
                        <FaTwitter color='white' size={24} />
                        <FaInstagram color='white' size={24} />  
                        <SiLinkedin color='white' size={24} />

                     </div>
                </div>

                
            
           </div>
            <div className='border-t-2'>
                    <p className='text-[#FAFAFA] text-center pt-5 pb-5'>© 2025 SKILLHIVE. All rights reserved.</p>
                </div>
           </Container>
          
            
        </footer>
    );
};

export default Footer;