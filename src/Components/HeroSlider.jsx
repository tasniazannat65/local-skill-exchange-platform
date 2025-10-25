import React, { useEffect, useState } from 'react';
import  {Swiper, SwiperSlide } from 'swiper/react';
import {Autoplay, Pagination, Navigation} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation'

const HeroSlider = () => {
    const [slides, setSlides] = useState([]);
    const [activeIndex, setActiveIndex] = useState(0);
    useEffect(()=>{
        fetch('/skills.json')
        .then(res=>res.json())
        .then(data=>setSlides(data))
    },[])
    const sliderData = slides.concat(slides);
    return (
        <div className='w-full h-[80vh]'>
            <Swiper 
            spaceBetween={0}
            centeredSlides={true}
            autoplay={{
                delay: 5000,
                disableOnInteraction: false
            }}
            pagination={{
                clickable: true
            }}
            navigation={true}
            loop={sliderData.length > 1}
            modules={[Autoplay, Pagination, Navigation]}
            onSlideChange={(swiper)=> setActiveIndex(swiper.realIndex)}
            className='w-full h-full'
            >
               {
                 sliderData.map((slide, index)=>(
                    <SwiperSlide key={`${slide.skillId} - ${index}`}>
                        <div className='relative w-full h-[90vh] flex items-center justify-center bg-cover bg-center' style={{backgroundImage:`url(${slide.image})`}}>

                            <div className='absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/40'>

                            </div>
                            <div className={`relative text-center  px-6 max-w-2xl transition-all duration-500
                                ${activeIndex === index ? 'animate__animated animate__slideInLeft animate__slow' : 'opacity-0'}`}>
                                <h2 className='text-3xl md:text-4xl text-white lg:text-5xl font-bold mb-3'>{slide.skillName}</h2>
                                <p className='text-gray-400 mb-6 text-sm lg:text-base '>{slide.description}</p>
                                <button className='btn px-6 py-2 bg-linear-to-r from-gray-800 to-gray-300 text-white font-semibold rounded-lg shadow-lg '>Explore Now</button>
                            </div>
                        </div>

                </SwiperSlide>

                ))
               }
                

            </Swiper>
        
            
        </div>
    );
};

export default HeroSlider;



















             
