import React, { useState } from 'react';
import 'react-calendar/dist/Calendar.css';
import Sidebar from '../../Dashboard/Sidebar/Sidebar';

const AddDoctor = () => {   
    const [info, setInfo] = useState({});
    const [file, setFile] = useState(null)
    const API_URL = import.meta.env.VITE_API_URL;

    const handleBlur = (e)=>{
        const newInfo = {...info};
        newInfo[e.target.name] = e.target.value
        setInfo(newInfo);
    }

    const handleFileChange = (e)=>{
        const newFile = e.target.files[0]
        setFile(newFile)
    }

    const handleSubmit = (e)=>{
        e.preventDefault();
        const formData = new FormData();
        formData.append('file', file);
        formData.append('name', info.name);
        formData.append('email', info.email);
      
        fetch(`${API_URL}/addDoctor`,{
            method: 'POST',
            body: formData 
        })
        .then(res=>res.json())
        .then(data=>console.log(data))
    }
    
    return (
        
            <div className="container-fluid" style={{backgroundColor:'#F4FDFB', height:'100%'}} >
                <div className="row">
                    <div className="col-md-2 min-vh-100">
                        <Sidebar/>
                    </div>
                    <div className="col-md-5 m-5">
                        <h5>Add a doctor</h5>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label  className="form-label">Name</label>
                                <input type="text" className="form-control" name='name' placeholder="your name" onBlur={handleBlur} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Email address</label>
                                <input type="email" className="form-control" name='email' placeholder="name@example.com" onBlur={handleBlur} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Upload an image</label>
                                <input 
                                type="file" 
                                className="form-control" 
                                name='file' 
                                placeholder="picture" 
                                onChange={handleFileChange} />
                            </div>
                            <button type="submit" className="btn btn-brand">Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        
    );
};

export default AddDoctor;