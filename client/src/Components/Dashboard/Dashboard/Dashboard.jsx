import React, { useContext, useEffect, useState } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import AppointsByDate from '../AppointsByDate/AppointsByDate';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { UserContext } from '../../../App';

const Dashboard = () => {
    const [selectedDate, setselectedDate] = useState(new Date());
    const [appointments, setAppointments] = useState([]);
    const [userInfo, ] =useContext(UserContext);
    // console.log(userInfo)
    const API_URL = import.meta.env.VITE_API_URL;

    const handleDateChange =(date)=>{
        setselectedDate(date);
           
        fetch(`${API_URL}/appointmentsByDate`,{
            method:'POST',
            headers: {'content-type':'application/json'},
            body: JSON.stringify(
                {
                    date:date.toDateString(), 
                    email:userInfo.user.email
                }
            )
        })
        .then(res=>res.json())
        .then(data=>setAppointments(data))
    }
    
    useEffect(()=>{
        if (!userInfo?.user?.email) return
        handleDateChange(new Date())
    },[]);
    
    return (
        <div>
            <div className="container-fluid row" style={{backgroundColor:'#F4FDFB', height:'100vh'}} >
                <div className="col-md-2">
                    <Sidebar/>
                </div>
                <div className="col-md-4 mt-5 ps-5">
                     <Calendar onChange={handleDateChange} value={new Date()} />
                </div>
                <div className="col-md-6 mt-5">
                    <AppointsByDate appointments={appointments} formattedDate={selectedDate.toDateString()} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;