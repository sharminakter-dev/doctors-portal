import React from 'react';
import wilson from '../../../assets/images/people1.png'
import ema from '../../../assets/images/people2.png'
import aliza from '../../../assets/images/people3.png'
import TestimonialDetails from '../TestimonialDetails/TestimonialDetails';

const testimonialData = [
    {
        qoute:' Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis cum non illo optio, laborum adipisci quasi. Repellat architecto ea voluptatum?',
        name:'Wilson Harry',
        from:'California',
        img: wilson
    },
    {
        qoute:' Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis cum non illo optio, laborum adipisci quasi. Repellat architecto ea voluptatum?',
        name:'Ema Gomez',
        from:'California',
        img: ema
    },
    {
        qoute:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis cum non illo optio, laborum adipisci quasi. Repellat architecto ea voluptatum?',
        name:'Aliza Farari',
        from:'California',
        img: aliza
    }
    
]

const Testimonials = () => {
    return (
        <section className='my-5 py-5'>
            <div className="container">
                <div className="section-header mx-5">
                    <h5 className='text-brand'>Testimonial</h5>
                    <h1>What Our Patients <br /> Says </h1>
                </div>
                <div className='row mt-5 '>
                    {
                        testimonialData.map((testimonial, idx)=> 
                        <div className="col-md-4" key={idx}>
                            <TestimonialDetails testimonial={testimonial} />
                        </div> )
                    }
                </div>
            </div>
        </section>
    );
};

export default Testimonials;