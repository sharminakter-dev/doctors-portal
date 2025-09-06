import React from 'react';
import coudi from '../../../assets/images/doctor-small.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone } from '@fortawesome/free-solid-svg-icons';

const Doctor = ({doctor}) => {
    return (
        <div>
            {
                doctor.image?
                <img src={`data:image/jpeg;base64,${doctor.image.img}`} height='300px' alt="doctor" />
                :
                <img src={`http://localhost:3000/${doctor.img}`} height='300px' alt="doctor" />
             }
            
            <h5>{doctor.name}</h5>
            <div className='d-flex justify-content-center' >
                <FontAwesomeIcon icon={faPhone} className='me-1 mt-1 text-brand' />
                <p>+880-188-934789</p>
            </div>
        </div>
    );
};

export default Doctor;