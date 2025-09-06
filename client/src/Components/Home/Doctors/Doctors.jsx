import React, { useEffect, useState } from 'react';
import Doctor from '../Doctor/Doctor';

const Doctors = () => {

    const items = [1, 2, 3]; 
    const [doctors, setDoctors] = useState([]);
    const API_URL = import.meta.env.VITE_API_URL;
    // console.log(API_URL)

    useEffect(()=>{
         fetch(`${API_URL}/doctors`)
        .then(res=>res.json())
        .then(data=>setDoctors(data))
    },[]);

    return (
        <div className='text-center'>
            <h5 className='text-brand'>Our Doctors</h5>
            <div className='row mt-5 '>
                
                {
                    doctors.map((doctor,idx)=> <div className="col-md-4 col-sm-12 mb-4" key={idx}>
                        <Doctor key={idx} doctor={doctor} />
                    </div>
                     )
                }
            </div>
        </div>
    );
};

export default Doctors;