import React, { useContext, useRef, useState } from 'react';
// import loginBg from '../../'
import loginBg from '../../../assets/images/login.png'
import { UserContext } from '../../../App';
import { createNewUser, googleLogin, resetPassword, signInUser } from './loginManager';
import { useLocation, useNavigate } from 'react-router-dom';

const Login = () => {

    const [formData, setFormData] = useState({isNewUser: false});
    const [,setUserInfo] = useContext(UserContext);
    const emailRef = useRef();
    const [resetMsg, setResetMsg] = useState('')
    const location = useLocation();
    const  navigate = useNavigate();
    const from = location.state?.from?.pathname || '/';
    // console.log(from)

    const handleSubmit = (e) =>{
        e.preventDefault();

        // create new user
        if(formData.isNewUser && formData.name && formData.email && formData.pass){
            createNewUser(formData.name, formData.email, formData.pass)
            .then(res=>handleResponse(res,true))
        }

        //  user sign-in with password
        if(!formData.isNewUser && formData.email && formData.pass){   
            signInUser(formData.email, formData.pass)
            .then(res=>handleResponse(res,true))
        }
    }

   const handleChange =(e)=>{
        // console.log(e.target.value);
        let validField = true
    
        if (e.target.name === 'pass'){
            const password = e.target.value;
            const validLength = password.length>6;
            const hasDigit = /\d/.test(password);
            const hasCapital = /[A-Z]/.test(password);
            validField = validLength && hasDigit && hasCapital;
        }
        if(validField && e.target.value !== ''){
            const newUserInfo = {...formData}
            newUserInfo[e.target.name] = e.target.value
            setFormData(newUserInfo)
        }
   }

   const handleGoogleLogin = ()=>{
        googleLogin()
        .then(res=>handleResponse(res,true))
   }


    // handleResponse
    const handleResponse = (res, redirect) => {
        setUserInfo(res);
        if(redirect && res.success){
            navigate(from, { replace: true });
        }
    };

    // reset password
    const handleResetPassword =()=>{
        const email = emailRef.current.value;
        if(email){
            resetPassword(email)
            .then(res=>setResetMsg(res));
        }else{
            setResetMsg('Please Enter your Email First')
        }
    }


    // console.log(formData)
   
    return (
        <div className="container  ">
            <div className="row align-items-center" style={{height:'100vh'}} >
                <div className="col-md-6 shadow p-5">
                    <form className=' ' onSubmit={handleSubmit} >
                        {
                            formData.isNewUser?
                            <>
                                <h6 className="text-secondary mb-5 text-center">SignUp</h6>
                                <input 
                                  type="text" 
                                  name="name" 
                                  id="" 
                                  placeholder='Username' 
                                  className='form-control mb-3' 
                                  onChange={handleChange}/>
                            </>:
                            <h6 className="text-secondary mb-5  text-center">Login</h6>
                        }
                        
                        <input 
                          type="text" 
                          name="email" 
                          id="" 
                          placeholder='Email' 
                          className='form-control mb-3' 
                          ref={emailRef}
                          onChange={handleChange} />
                        <input 
                          type="text" 
                          name="pass" 
                          id="" 
                          placeholder='Password' 
                          className='form-control mb-3' 
                          onChange={handleChange} />
                        {
                            formData.isNewUser?
                            <>
                                <a 
                                  type='button' 
                                  className='text-brand text-start mb-3' 
                                  onClick={()=>setFormData({isNewUser: false})}>
                                    already have an account?
                                </a>
                                <button type='submit' className="btn btn-brand form-control mt-3 ">Sign up</button>
                            </>:
                            <>
                                <a  
                                  type='button' 
                                  className='text-danger text-start mb-3' 
                                  onClick={handleResetPassword} >Forgot password?
                                </a> 
                                {
                                    resetMsg && <p className="text-danger">{resetMsg}</p>
                                }
                                <br />
                                <a 
                                  type='button' 
                                  className='text-brand text-start mb-3' 
                                  onClick={()=>setFormData({isNewUser: true})}>
                                    don't have an account?
                                </a>
                                <button type='submit' className="btn btn-brand form-control mt-3 ">Sign in</button>
                            </>
                        }
                        <p className='text-center'>or</p>
                        <button className="btn btn-brand form-control" onClick={handleGoogleLogin} >Sign in With Google</button>
                    </form>
                </div>
                <div className="col-md-6 d-none d-md-block align-self-end">
                    <img src={loginBg} className='img-fluid' alt=""/>
                </div>
            
            </div>
        </div>
    );
};

export default Login;