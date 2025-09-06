import React from 'react';
import NavBar from '../../SharedComponets/NavBar/NavBar';
import HeaderMain from '../HeaderMain/HeaderMain';
import './Header.css'
import BusinessInfo from '../BusinessInfo/BusinessInfo';

const Header = () => {
    return (
        <div className='headerContainer' >
            <NavBar isAppointmentPage={false} />
            <HeaderMain/>
            <BusinessInfo/>
        </div>
    );
};

export default Header;