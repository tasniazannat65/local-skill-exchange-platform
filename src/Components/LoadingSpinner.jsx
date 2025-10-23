import React from 'react';
import { RotatingLines } from 'react-loader-spinner';

const LoadingSpinner = () => {
    return (
 <div className='flex justify-center items-center min-h-screen'>
<RotatingLines
  visible={true}
  height="96"
  width="96"
  color="orange"
  strokeWidth="5"
  animationDuration="0.75"
  ariaLabel="rotating-lines-loading"
  
  />

    
 </div>
    );
};

export default LoadingSpinner;