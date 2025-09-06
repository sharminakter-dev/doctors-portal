import React from 'react';
import featured from '../../../assets/images/treatment.png'


const FeaturedService = () => {
    return (
        <section className='pb-0 pb-md-5 my-5 '>
            <div className="container mb-5">
                <div className="row mb-5">
                    <div className="col-md-5 mb-4 m-md-0">
                        <img src={featured} alt="featured-img" className='img-fluid' />
                    </div>
                    <div className="col-md-7 align-self-center">
                        <h1 >Exceptional Dental care, on your term</h1>
                        <p className="text-secondary my-5">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Adipisci natus, quos velit alias veritatis laborum ex fugiat ipsam assumenda saepe nobis tempore, in maiores ipsum dolore doloremque ipsa necessitatibus eius.
                        </p>
                        <button className='btn btn-brand'>Learn More</button>
                    </div>
                </div>
            </div>
            
        </section>
    );
};

export default FeaturedService;