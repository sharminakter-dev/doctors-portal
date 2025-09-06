import React from 'react';
import chair from '../../../assets/images/chair.png';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './AppointmentHeader.css'

const AppointmentHeader = ({handleDateChange}) => {
    
    return (
        <main style={{height:'600px'}} className='row d-flex align-items-center  chair-bg'>
            <div className="col-md-4 offset-md-1">
                <h1 style={{color:'#3A4256'}}>Appointment </h1>
                <Calendar onChange={handleDateChange} value={new Date()} />
            </div>
            <div className="col-md-6 mt-5" >
                <img src={chair} alt="" className="img-fluid" />
            </div>
        </main>
    );
};

export default AppointmentHeader;