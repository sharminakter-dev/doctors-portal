import React from 'react';

const TestimonialDetails = ({testimonial}) => {
    return (
        <div className='card shadow p-3 mb-3' >
            <p className='text-secondary' >{testimonial.qoute}</p>
            <div className='d-flex ms-3 mt-3'>
                <img src={testimonial.img} height='50px' alt="customer" />
                <div className='ms-3 '>
                    <p className='text-brand m-0' >{testimonial.name}</p>
                    <small>{testimonial.from}</small>
                </div>
            </div>
        </div>
    );
};

export default TestimonialDetails;