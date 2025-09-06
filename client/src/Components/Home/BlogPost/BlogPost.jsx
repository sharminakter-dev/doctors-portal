import React from 'react';

const BlogPost = ({blog}) => {
    return (
         <div className=' shadow rounded p-3 w-25 ' >
            <div className='d-flex ms-3 mt-3'>
                <img src={blog.authorImg} height='50px' alt="customer" />
                <div className='ms-3'>
                    <p className='text-brand m-0 fs-6' >{blog.author}</p>
                    <small>{blog.date}</small>
                </div>
            </div>
            <h5 className=' mt-3'> {blog.title} </h5>
            <p className='text-secondary mt-3' >{blog.descripttion}</p>
            
        </div>
    );
};

export default BlogPost;