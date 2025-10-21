import React from 'react';
import { NavLink } from 'react-router';

const MyLink = ({children, to}) => {
    return (
        <div>
            <NavLink to={to} className={({isActive})=> `font-semibold text-lg ${isActive ? 'border-b-2 border-b-primary text-secondary' : 'text-secondary'}`}>
                {children}
            </NavLink>
            
        </div>
    );
}; 

export default MyLink;