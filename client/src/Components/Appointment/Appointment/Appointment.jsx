import React, { useState } from 'react';
import NavBar from '../../SharedComponets/NavBar/NavBar';
import Footer from '../../SharedComponets/Footer/Footer';
import AppointmentHeader from '../AppointmentHeader/AppointmentHeader';
import BookAppintment from '../BookAppintment/BookAppintment';

const Appointment = () => {
    const [selectedDate, setselectedDate] = useState(new Date())
    const handleDateChange =(date)=>{
        setselectedDate(date)
    }

    return (
        <div>
            <NavBar isAppointmentPage={true}/>
            <AppointmentHeader handleDateChange={handleDateChange} />
            <BookAppintment date={selectedDate} />
            <Footer/>
        </div>
    );
};

export default Appointment;