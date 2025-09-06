import React from 'react';

const AppointsByDate = ({appointments, formattedDate}) => {
    // console.log(appointments)
    return (
        <div >
            <div className='d-flex justify-content-between align-items-center pe-4  mb-4 '>
                <h5 className='text-brand' >Appointments</h5>
                <p className='text-secondary' >{formattedDate.split(',')[0]}</p>
            </div>
            {
                appointments.length?
                 <table className="table-auto border-collapse w-full">  
                <thead>     
                    <tr className='text-secondary '>
                        <th className='ps-0 pe-5 py-2'>Name</th>
                        <th className='px-3 py-2'>phone</th>
                        <th className='px-3 py-2'>Email</th>
                        <th className='px-3 py-2'>Action</th>
                    </tr>
                </thead> 
                <tbody>
                    {
                        appointments.map((appointment,idx)=>
                            <tr key={idx}>
                                <td className='ps-0 pe-5' >{appointment.name}</td>
                                <td className='px-2' >{appointment.phone}</td>
                                <td className='px-2' >{appointment.email}</td>
                                <td> <button className="btn btn-brand text-white mx-5 my-3">Not visited</button> </td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
                :
                <div className="p-5">
                    <h4 className="lead text-center">No appointments</h4>
                </div>
            }
           
        </div>
    );
};

export default AppointsByDate;

