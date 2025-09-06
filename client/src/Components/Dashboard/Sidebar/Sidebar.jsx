import { faCalendar, faFileLines, faGear, faGripHorizontal, faHouse, faRightFromBracket, faUserPlus, faUsers } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './sidebar.css'
import { UserContext } from '../../../App';
import { signoutUser } from '../../Login/Login/loginManager';


const Sidebar = () => {
    const [userInfo, setUserInfo] = useContext(UserContext);
    const [isDoctor, setIsDoctor] = useState(false);
    const navigate = useNavigate()
    const API_URL = import.meta.env.VITE_API_URL;
    
    useEffect(()=>{
        if (!userInfo?.user?.email) return
        fetch('${API_URL}/isDoctor',{
            method: 'POST',
            headers: {'content-type':'application/json'},
            body: JSON.stringify({email: userInfo?.user?.email})
        })
        .then(res=> res.json())
        .then(data=>setIsDoctor(data))
    },[]);

    const handleLogout =()=>{
        signoutUser()
        .then(res=>setUserInfo(res));
    }

    return (
        <div className='sidebar btn-brand d-flex flex-column justify-content-between vh-100 text-white'>
            <ul className="list-unstyled d-flex flex-column">
                <li className='nav-item'>
                    <Link to="/dashboard/appointment">
                        <FontAwesomeIcon icon={faGripHorizontal} />
                        <span className='ms-2'>Dashboard</span>
                    </Link>
                </li>
               
                <li className='nav-item'>
                            <Link to="/appointment">
                                <FontAwesomeIcon icon={faCalendar} />
                                <span className='ms-2'>Appointment</span>
                            </Link>
                </li>
                { 
                    isDoctor &&
                    <div>
                        
                        <li className='nav-item mt-4'>
                            <Link to="/allPatients" >
                                <FontAwesomeIcon icon={faUsers} />
                                <span className='ms-2' >Patients</span>
                            </Link>
                        </li>
                        <li className='nav-item mt-4'>
                            <Link to="/">
                                <FontAwesomeIcon icon={faFileLines} />
                                <span className='ms-2' >Prescriptions</span>
                            </Link>
                        </li>
                        <li className='nav-item mt-4'>
                            <Link to="/addDoctor">
                                <FontAwesomeIcon icon={faUserPlus} />
                                <span className='ms-2' >Add Doctor</span>
                            </Link>
                        </li>
                        <li className='nav-item mt-4'>
                            <Link to="/">
                                <FontAwesomeIcon icon={faGear} />
                                <span className='ms-2' >Settings</span>
                            </Link>
                        </li>
                    </div>
                }
            </ul>
            <ul className='list-unstyled text-white flex-end'>
                <li className='nav-item mb-3'>
                    <Link to="/">
                        <FontAwesomeIcon icon={faHouse} />
                        <span className='ms-2'>Home</span>
                    </Link>
                </li>
                <li className='nav-item ' onClick={handleLogout} role="button" >
                    <Link to="/">
                        <FontAwesomeIcon icon={faRightFromBracket} />
                        <span>Logout</span>
                    </Link>
                </li>
            </ul>
        </div>

    );
};

export default Sidebar;