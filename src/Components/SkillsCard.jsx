import React from 'react';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';
import { Link } from 'react-router';

const SkillsCard = ({skill}) => {
   
    return (
        <div className='bg-base-100 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl animate__animated animate__fadeInUp animate__slow    hover:scale-105 transition-transform duration-300'>
            <img className='w-full h-48 object-cover' src={skill.image} alt={skill.skillName} />
            <div className='p-4'>
                <h3 className='text-xl text-secondary font-semibold mb-2'>{skill.skillName}</h3>
                <div className='flex items-center justify-between mb-3'>
                    <div className='flex items-center gap-2'>
                    <span className='text-gray-600 font-bold  text-lg'>{skill.rating}</span>
                   {
                    Array(5).fill(0).map((_, i)=>{
                        if(i + 1 <= Math.floor(skill.rating)){
                             return <span key={i} className='text-orange-400'><FaStar/></span>

                        }
                        else if(i < skill.rating) {
                            return <span key={i} className='text-orange-400'><FaStarHalfAlt /></span>
                        }
                        else{
                            return <span key={i} className='text-orange-400'><FaStar/></span>
                        }
                    })
                   }

                    </div>
                    <span className='text-gray-600 text-lg font-semibold'>${skill.price}</span>
                </div>
              
                <Link to={`/skills-details/${skill.skillId}`} className='btn  btn-primary text-secondary-content py-2 rounded-lg hover:btn-accent hover:scale-105  transition-transform duration-200'>View Details</Link>
                
                

            </div>
            
        </div>
    );
};

export default SkillsCard;