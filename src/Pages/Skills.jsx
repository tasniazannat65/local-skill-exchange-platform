import React, {  use } from 'react';
import SkillsCard from '../Components/SkillsCard';

const skillsPromise = fetch('/skills.json')
.then(res=>res.json())

const Skills = () => {
    const skillsData = use(skillsPromise)
    const homeSkills = skillsData.slice(0,6)
    return (
       <div>
         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-10'>
            
            {
                homeSkills.map(skill=> <SkillsCard key={skill.skillId} skill={skill}></SkillsCard>)
            }
            
            
        </div>
      

       </div>
    );
};

export default Skills;