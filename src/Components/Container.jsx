import React from 'react';

const Container = ({children}) => {
    return (
        <div className='w-11/12 mx-auto pt-4 md:pt-6 lg:pt-8'>
            {children}
        </div>
    );
};

export default Container;