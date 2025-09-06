import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from '../../../App';
import { jwtDecode } from "jwt-decode";
import { Navigate, Outlet, useLocation } from 'react-router';

const PrivateRoute = ({children, ...rest}) => {
    const [userInfo, ] = useContext(UserContext);
    const [checking, setChecking] = useState(true);
    const location = useLocation();

    const isloggedInUser = ()=>{
        const token = sessionStorage.getItem('token');
        if(!token){
            return false
        }
        const decoded_token = jwtDecode(token);
        const currentTime = new Date().getTime()/1000;
        return decoded_token.exp> currentTime;
    }

    useEffect(() => {
        setChecking(false);
    }, []);

    if (checking) {
        return <p>Loading...</p>;
    }
    if(userInfo?.user?.email || isloggedInUser()){
        return <Outlet/>
    }else{
        return <Navigate to='/login' state={{from:location}} />
    }
};

export default PrivateRoute;