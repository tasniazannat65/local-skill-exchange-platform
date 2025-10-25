import React from 'react';
import PopularSkills from '../Components/PopularSkills';
import TopRatedProviders from '../Components/TopRatedProviders';
import HeroSlider from '../Components/HeroSlider';
import SkillWork from '../Components/SkillWork';
import JoinAsProvider from '../Components/JoinAsProvider';

const Home = () => {
    return (
        <div>
            <title>SkillHive Exchange Platform || Home</title>
          
            <main>
                <section>
                    <HeroSlider/>
                    
                </section>
                <section>
                  <PopularSkills/>
                    
                </section>
                 <section>
                    <TopRatedProviders/>
                </section>
                <section>
                    <SkillWork/>
                </section>
                <section>
                    <JoinAsProvider/>
                </section>
              

            </main>
           
            
        </div>
    );
};

export default Home;