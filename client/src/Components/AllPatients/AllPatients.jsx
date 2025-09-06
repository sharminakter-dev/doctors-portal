import React, { useContext, useEffect, useState } from 'react';
import Sidebar from '../Dashboard/Sidebar/Sidebar';
import { UserContext } from '../../App';

const AllPatients = () => {
    const [appointments, setAppointments] = useState([]);
    const [userInfo, ] = useContext(UserContext);
    const [isDoctor, setIsDoctor] = useState(false);
    const API_URL = import.meta.env.VITE_API_URL;
    useEffect(()=>{
            fetch('${API_URL}/isDoctor',{
                method: 'POST',
                headers: {'content-type':'application/json'},
                body: JSON.stringify({email: userInfo.user.email})
            })
            .then(res=> res.json())
            .then(data=>setIsDoctor(data))
        },[]);

    useEffect(()=>{
        fetch(`${API_URL}/appointments`)
        .then(res=>res.json())
        .then(data=>setAppointments(data))
    },[]);

    return (
        <div className='container-fluid row d-flex'>
            <div className="col-md-2">
                <Sidebar/>
            </div>
            {
                isDoctor?
                      <div className="col-md-10 p-4 ps-5">
                            <h5 className="text-brand mb-5">All Patients</h5>
                            <table className="table table-borderless">
                                <thead>
                                    <tr>
                                        <th className="text-secondary ">Sr No</th>
                                        <th className="text-secondary">Name</th>
                                        <th className="text-secondary">Gender</th>
                                        <th className="text-secondary">Age</th>
                                        <th className="text-secondary">Weight</th>
                                        <th className="text-secondary">Phone</th>
                                        <th className="text-secondary">Email</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        appointments.map((appointment,index)=>
                                            <tr key={index}>
                                                <td> {index+1} </td>
                                                <td> {appointment.name} </td>
                                                <td> {appointment.gender} </td>
                                                <td> {appointment.age} </td>
                                                <td> {appointment.wight}KG </td>
                                                <td> {appointment.phone} </td>
                                                <td> {appointment.email} </td>
                                            </tr>
                                        )
                                    }
                                </tbody>
                            </table>
                        </div>
                :
                    <div className="col-md-10 p-4 ps-5">
                        <h5 className="text-brand mt-5 text-center">You do not have the Access</h5>
                    </div>
            }
          
            
        </div>
    );
};

export default AllPatients;