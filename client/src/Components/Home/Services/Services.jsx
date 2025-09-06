import React from 'react';
import fluoride from '../../../assets/images/fluoride.png'
import cavity from '../../../assets/images/cavity.png'
import whitening from '../../../assets/images/whitening.png'
import ServiceDetails from '../ServiceDetails/ServiceDetails';

const serviceData = [
    {
        name: 'Fluoride Treatment',
        description: 'A protective treatment that strengthens your teeth and helps prevent cavities.',
        img: fluoride
    },
    {
        name: 'Cavity Filling',
        description: 'A procedure to restore teeth damaged by decay, preventing further damage and pain.',
        img: cavity
    },
    {
        name: 'Teeth Whitening',
        description: 'A cosmetic treatment to brighten your smile by removing stains and discoloration.',
        img: whitening
    }
];

const Services = () => {
    return (
        <section className='services-container mt-5'>
            <div className='text-center'>
                <h5 className='text-brand' >OUR SERVICES</h5>
                <h2>Services We Provide</h2>
            </div>
            <div className='d-flex justify-content-center'>
                <div className='w-75 row mt-5 pt-5' >
                    {
                        serviceData.map((service, idx)=> <ServiceDetails key={idx} service={service} /> )
                    }
                </div>
            </div>
        </section>
    );
};

export default Services;