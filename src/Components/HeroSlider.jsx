import React, { useState } from 'react';
import Container from './Container';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import { animated, useSpring } from '@react-spring/web'
import skillsData from '../../public/skills.json'

const HeroSlider = () => {
    const [activeIndex, setActiveIndex] = useState(0);
   
    return (
        <div className='w-full bg-linear-to-b from-gray-900 to-gray-800 py-10 '>
            
        <Container>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold text-accent mb-8 text-center'>
                Learn, Share & Grow with <span className='text-white '>SKILLHIVE</span>
            </h2>
            <Swiper effect='coverflow'
            grabCursor={true}
            centeredSlides={true}
            slidesPerView='auto'
            loop={true}
            autoplay={{
                delay: 4000,
                disableOnInteraction: false
            }}
            coverflowEffect={{
                rotate: 50,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: true
            }}
            navigation={true}
            pagination={{clickable: true}}
            modules={[EffectCoverflow, Pagination, Autoplay, Navigation]}
            onSlideChange={(Swiper)=> setActiveIndex(Swiper.realIndex)}
            className='h-[700px]'
            >
                {
                    skillsData.map((skill, index) =>{
                         const fadeAnim = useSpring({
                         opacity: activeIndex === index ? 1 : 0.5,
                         transform: activeIndex === index ? 'scale(1)' : 'scale(0.9)',
                         config: {tension: 170, friction: 26}
                     });
                    
                    return     (
                         <SwiperSlide key={skill.skillId} className='w-[400px] md:w-[500px] lg:w-[600px] h-full relative rounded-xl overflow-hidden shadow-2xl'>
                            
                            <animated.div style={fadeAnim}
                            className='relative w-full h-full' 
                             > 
                                <img src={skill.image} alt={skill.skillName} className='w-full  h-full object-contain rounded-xl' />
                                <div className='absolute inset-0 bg-black/40 flex flex-col items-center justify-end p-6 text-white'>
                                <h3 className='text-2xl font-semibold mb-3'>{skill.skillName}</h3>
                                <p className='text-lg text-gray-200 mb-3'>Explore and learn this skill locally</p>

                                </div>

                            </animated.div>
                        </SwiperSlide>
                    )
                    }
                   )
                       
                    
                }


            </Swiper>
            
        </Container>
            

            
        </div>
    );
};

export default HeroSlider;