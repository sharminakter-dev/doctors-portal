import React from 'react';
import chair from '../../../assets/images/chair.png'
import { Link } from 'react-router';

const HeaderMain = () => {
    return (
        <main style={{height:'600px'}} className='row d-flex align-items-center'>
            <div className="col-md-4 col-sm-6 col-12 offset-md-1">
                <h1 style={{color:'#3A4256'}}>Your New smile <br /> Starts Here </h1>
                <p className='text-secondary'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Modi excepturi, blanditiis natus adipisci repellendus sunt.</p>
                <Link to='/appointment'> <button className='btn btn-brand' >GET APPOINTMENT</button> </Link>
            </div>
            <div className="col-md-6">
                <img src={chair} alt="" className="img-fluid" />
            </div>
        </main>
    );
};

export default HeaderMain;