import React from 'react';
import toast, { Toaster } from 'react-hot-toast';


const BookSessionForm = () => {
    const handleSubmit = (e)=>{
        e.preventDefault();
        toast.success('Session booked successfully!!')
        e.target.reset();

    }
    return (
       
  <div className="hero-content flex-col lg:flex-row-reverse">
  
    
    <div className="card bg-gradient-to-r from-primary via-accent- to-accent-content w-full max-w-sm shrink-0 shadow-lg hover:shadow-2xl">
      <div className="card-body">
       <form onSubmit={handleSubmit} className=''>
         <fieldset className="fieldset">
          <label className="label text-lg text-neutral font-semibold">Name</label>
          <input type="name" name='name' className="input text-gray-400 w-full" placeholder="Enter your name" />
          <label className="label text-lg text-neutral font-semibold">Email</label>
          <input type="email" name='email' className="input text-gray-400 w-full" placeholder="example@gmail.com" />
        
          
          <button type='submit' className="btn w-full bg-gradient-to-r from-primary via-accent  to-primary text-white font-semibold text-lg mt-4 hover:scale-105 transition-transform duration-200">Submit</button>
        </fieldset>
       </form>
      </div>
    </div>

    <Toaster/>
  </div>

    );
};

export default BookSessionForm;