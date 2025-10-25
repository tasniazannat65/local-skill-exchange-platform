import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import Container from '../Components/Container';
import { toast } from 'react-toastify';

const JoinProviderFrom = () => {
    const handleJoinForm = (e)=>{
        e.preventDefault()
        toast.success('Application Submitted Successfully!')
        e.target.reset()

    }
    return (
        <div>
            <title>SkillHive Exchange Platform || Join Provider Form</title>
            <header>
                <nav>
                    <Navbar/>
                </nav>
            </header>
            <main>
                <div className='bg-gray-300 py-12'>
                    <Container>
                          <div className='bg-white p-8 rounded-2xl max-w-6xl mx-auto shadow-lg'>
                            <h2 className='text-3xl font-bold text-center text-secondary mb-2'>Join as a Skill Provider</h2>
                            <p className='text-gray-500 text-center mb-8'>Share your expertise and inspire others to learn</p>
                            <form onSubmit={handleJoinForm}>
                         <fieldset className='fieldset grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 '>
                            <input type="text" placeholder="Full Name" name='name' className="input w-full" required/>
                         <input type="email" placeholder="example@gmail.com" name='email' className="input w-full" required />
                         <input type="text" placeholder="Phone Number" name='number'  className="input w-full" />
                         <select defaultValue="Pick a browser" className="select w-full">
                        <option disabled={true}>Choose Skill Category</option>
                            <option>Technology</option>
                       <option>Cooking</option>
                 <option>Music</option>
                 <option>Design</option>
                 <option>Writing</option>
               </select>
                                        <input type="text"  placeholder="Skill Name/Experience" className="input w-full" />
                                        <input type="number" placeholder="Experience (years)" className="input w-full" />
                                        <input type="text" placeholder="Address / Location" className="input w-full  " />
                                        <textarea className="textarea w-full md:row-span-2 lg:row-span-2 " placeholder="Short Bio / Description"></textarea>
                                        <input type="text" name='photo' placeholder="Profile Image URL " className="input w-full" />
                                          <button type='submit' className='btn w-full md:col-span-2 lg:col-span-2 bg-amber-600 text-lg font-semibold text-white rounded-lg '>Submit Application</button>

                                        
                         </fieldset>

                            </form>

                        </div>

                    </Container>
                    
                      
                   

                </div>

            </main>
            <footer>
                <Footer/>
            </footer>
        </div>


    );
};

export default JoinProviderFrom;


//     
//       <input type="text" placeholder="Skill Name / Expertise" className="input input-bordered w-full" />
//       <input type="number" placeholder="Experience (years)" className="input input-bordered w-full" />
//       <input type="text" placeholder="Address / Location" className="input input-bordered w-full md:col-span-2" />
//       <textarea placeholder="Short Bio / Description" className="textarea textarea-bordered w-full md:col-span-2"></textarea>
//       <input type="text" placeholder="Profile Image URL (optional)" className="input input-bordered w-full md:col-span-2" />

//       <button type="submit" className="btn bg-gradient-to-r from-orange-400 to-yellow-500 text-white font-semibold w-full md:col-span-2">
//         Submit Application
//       </button>
//     </form>
//   </div>
// </div>