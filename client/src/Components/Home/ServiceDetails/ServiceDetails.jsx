import React from 'react';

const ServiceDetails = ({service}) => {
    return (
        <div className='col-md-4 text-center' >
            <img src={service.img} height='50px' alt="service_img" />
            <h5 className='my-3' >{service.name}</h5>
            <p className='text-secondary' >{service.description}</p>
        </div>
    );
};

export default ServiceDetails;