import React from 'react';
import Modal from 'react-modal';
import { useForm } from "react-hook-form"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleXmark, faSquareXmark } from '@fortawesome/free-solid-svg-icons';

const customStyles = {
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
  },
};
// Make sure to bind modal to your appElement (https://reactcommunity.org/react-modal/accessibility/)
Modal.setAppElement('#root');


const AppointmentForm = ({modalIsOpen, closeModal, appointmentOn, date}) => {
    const API_URL = import.meta.env.VITE_API_URL;
    // react hook form
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()

    const onSubmit = (data) => {
        data.service = appointmentOn;
        data.date = date.toDateString();
        data.created = new Date()

        fetch(`${API_URL}/addAppointment`,{
            method:'POST',
            headers: {'content-type' : 'application/json'},
            body: JSON.stringify(data)
        })
        .then(res=>res.json())
        .then(success=>{
            if(success){
                closeModal();
                alert('appointment created successfully.')
            }
        })

    }

    return (
        <div>
            <Modal
                isOpen={modalIsOpen}
                // onAfterOpen={afterOpenModal}
                onRequestClose={closeModal}
                style={customStyles}
                contentLabel="Example Modal"
            >
                <button onClick={closeModal} className='float-end border-0 bg-white ' > 
                    <FontAwesomeIcon icon={faSquareXmark} className="fs-3" /> 
                </button>
                <h2 className='text-brand text-center' >{appointmentOn}</h2>
                <p className='text-center text-secondary'><small>ON {date.toDateString()}</small></p>
                <form onSubmit={handleSubmit(onSubmit)} >
                    <div className="form-group mb-3 mt-5">
                        <input className="text form-control" {...register("name",{required: true })} placeholder='Your Name' />
                        {errors.name && <span className='text-danger' >This field is required</span>}
                    </div>
                     <div className="form-group mb-3">
                        <input className="text form-control" {...register("phone", {required: true })} placeholder='Phone Number' />
                        {errors.phone && <span className='text-danger' >This field is required</span>}
                    </div>
                    <div className="form-group mb-3">
                        <input className="text form-control" {...register("email", {required: true })} placeholder='Email' />
                        {errors.email && <span className='text-danger' >This field is required</span>}
                    </div>
                    <div className="form-group row mb-3">
                        <div className="col-4">
                            <select className='form-select' id=""  {...register("gender", {required: true })}>
                                <option disabled={true} value="Not Set">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Not Set">Other</option>
                            </select>
                            {errors.gender && <span className='text-danger' >This field is required</span>}  
                        </div>
                        <div className="col-4">
                            <input className="text form-control" {...register("age", {required: true })} placeholder='Age' />
                            {errors.age && <span className='text-danger' >This field is required</span>}
                        </div>
                        <div className="col-4">
                            <input className="text form-control" {...register("weight", {required: true })} placeholder='Weight' />
                            {errors.weight && <span className='text-danger' >This field is required</span>}
                        </div>
                    </div>

                    <div className="form-group text-end">
                        <button type='submit' className="btn btn-brand">Send</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default AppointmentForm;