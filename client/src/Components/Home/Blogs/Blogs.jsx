import React from 'react';
import ralph from '../../../assets/images/people1.png'
import ema from '../../../assets/images/people2.png'
import sinthia from '../../../assets/images/people3.png'
import BlogPost from '../BlogPost/BlogPost';

const blogData = [
    {
        title:'Check atleat a doctor in a year for your teeth',
        descripttion:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis cum non illo optio, laborum adipisci quasi. Repellat architecto ea voluptatum?',
        author:'Dr.Ralph Talon',
        authorImg: ralph,
        date: '23 april 2024'
    },
    {
        title:'Two time brush in a day can keep you healthy',
        descripttion:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis cum non illo optio, laborum adipisci quasi. Repellat architecto ea voluptatum?',
        author:'Dr.Sinthia',
        authorImg: sinthia,
        date: '23 april 2024'
    },
    {
        title:'The tooth cancer is taking a challenge',
        descripttion:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis cum non illo optio, laborum adipisci quasi. Repellat architecto ea voluptatum?',
        author:'Dr.Ralph Talon',
        authorImg: ralph,
        date: '23 april 2024'
    }
]

const Blogs = () => {
    return (
        <section className='my-5 py-5 text-center'>
            <div className="container">
                <div className="section-header">
                    <h5 className='text-brand'>Our Blogs</h5>
                    <h1>From Our Blog News</h1>
                </div>
                <div className='d-flex justify-content-around mt-5' >
                    {
                        blogData.map((blog, idx)=> <BlogPost key={idx} blog={blog} /> )
                    }
                </div>
            </div>
        </section>
    );
};

export default Blogs;