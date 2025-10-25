import React from 'react';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';
import BookSessionForm from './BookSessionForm';

const SkillDetailsCard = ({skills}) => {
    
    return (
       <div className='flex flex-col lg:flex-row justify-between items-center gap-5'>
         <div className=' flex-1 bg-base-100 rounded-2xl shadow-lg p-8 space-y-3 lg:space-y-5 hover:shadow-2xl transition-shadow duration-300 animate__animated animate__slideInDown'>
            <img className='w-full h-full object-contain rounded-xl md-6' src={skills.image} alt={skills.skillName} />
           <div className='flex justify-between items-center gap-2 lg:gap-0'>
             <h2 className='text-[16px] md:text-lg lg:text-xl font-semibold text-secondary'>{skills.skillName}</h2>
            <p className='badge bg-accent text-base-100 font-semibold text-lg flex justify-center  items-center px-6 py-4 rounded-full'>{skills.category}</p>
           </div>

            <p className='text-lg font-semibold text-neutral'>Author: <span className='text-gray-400'>{skills.providerName}</span></p>
            <p className='text-lg font-medium text-neutral'>Email: <span className='text-gray-400'>{skills.providerEmail}</span> </p>
            
                <p className='text-lg font-semibold text-neutral'>slots Available: <span className='text-primary'>{skills.slotsAvailable}</span></p>

            
            <p className='text-lg font-medium text-neutral border-t-2 border-t-gray-200 py-2'>Description: <span className='text-gray-400'>{skills.description}</span></p>
            <div className='flex justify-between items-center border-t-2 border-t-gray-200 py-2'>
                <p className=' text-lg font-semibold text-neutral'>Price: <span className='text-gray-500'>${skills.price}</span></p>

               <div className='flex gap-2 items-center'>
                  <span className='text-gray-600 font-bold  text-lg'>{skills.rating}</span>
                {
                    Array(5).fill(0).map((_, i)=>{
                        if(i + 1 <= Math.floor(skills.rating)){
                             return <span key={i} className='text-orange-400'><FaStar/></span>

                        }
                        else if(i < skills.rating) {
                            return <span key={i} className='text-orange-400'><FaStarHalfAlt /></span>
                        }
                        else{
                            return <span key={i} className='text-orange-400'><FaStar/></span>
                        }
                    })
                   }
               </div>


                   
            </div>
            
            
        </div>
        
        
            <div className='flex-1'>
                  <h2 className='text-2xl md:text-3xl lg:text-4xl text-center font-bold text-primary'>Book Your Session</h2>
                <BookSessionForm/>
            </div>
       
       </div>
    );
};

export default SkillDetailsCard;