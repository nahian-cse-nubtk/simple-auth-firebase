import React from 'react';
import { NavLink } from 'react-router';

const Navber = () => {
    return (
        <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/login">LogIn</NavLink>
        </nav>
    );
};

export default Navber;