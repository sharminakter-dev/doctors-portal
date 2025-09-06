import React from 'react';
import { Link } from 'react-router';


const NavBar = ({isAppointmentPage}) => {

    return (
        <nav className="navbar navbar-expand-lg">
            <div className="container-fluid">
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                        <Link className="nav-link ms-5" to="/" >Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link ms-5" to="/allPatients" >patient</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link ms-5"  to="/dashboard/appointment" >Dashboard</Link>
                    </li>
                    <li className="nav-item">
                        <Link className={`nav-link ms-5 ${isAppointmentPage?'':'text-white'}`} to="" >Admin</Link>
                    </li>
                    <li className="nav-item">
                        <Link className={`nav-link ms-5 ${isAppointmentPage?'':'text-white'}`} to="" >Blogs</Link>
                    </li>
                    <li className="nav-item">
                        <Link className={`nav-link ms-5 ${isAppointmentPage?'':'text-white'}`} to="" >Contact Us</Link>
                    </li>
                    <li className="nav-item">
                        <Link className={`nav-link ms-4 ${isAppointmentPage?'':'text-white'}`} to="/login" >Login</Link>
                    </li>
                </ul>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;