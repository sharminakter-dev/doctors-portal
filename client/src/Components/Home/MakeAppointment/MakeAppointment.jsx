import React from 'react';
import doctor from '../../../assets/images/doctor.png'
import './MakeAppointment.css'

const MakeAppointment = () => {
    return (
        <section className='make-appointment' >
            <div className="containet">
                <div className="row">
                    <div className="col-md-5 d-none d-md-block">
                        <img src={doctor} alt="" />
                    </div>
                    <div className="col-md-7 text-white py-5">
                        <h5 className="text-uppercase text-brand">Appointment</h5>
                        <h1 className="my-4">Make an Appointment <br /> Today  </h1>
                        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempora dolore molestias suscipit alias, ipsa sit.</p>
                        <button className='btn btn-brand'>Learn More</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MakeAppointment;