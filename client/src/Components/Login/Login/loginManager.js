import { initializeApp } from 'firebase/app';
import firebaseConfig from './firebase.config'
import { 
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    signOut,
    updateProfile,
    sendPasswordResetEmail,   } 
    from "firebase/auth";
import { getAnalytics } from 'firebase/analytics';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth();



export const createNewUser = (name, email, password)=>{
    return createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
    // Signed up 
    // The signed-in user info.
        const userInfo = result.user;

        const signedInUser = {
            success:true,
            isLoggedIn:true,
            user:{
                uid: userInfo.uid,
                name:userInfo.displayName,
                email: userInfo.email,
                photoURL:userInfo.photoURL,

            }
        }
        updateUser(name, userProfile);
        storeAuthToken();
        verifyEmail();
        return signInUser;
    })
    .catch((error) => {
        const loginError ={
                success:false,
                errorMessage : error.message,
                isLoggedIn: false
        }
        storeAuthToken();
        return loginError;
    });
}


export const signInUser = (email, password)=>{
    return signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
        // Signed in 
        const userInfo = userCredential.user;
        const signedInUser = {
            success:true,
            isLoggedIn:true,
            user:{
                uid: userInfo.uid,
                name:userInfo.displayName,
                email: userInfo.email,
                photoURL:userInfo.photoURL,

            }
        }
        storeAuthToken();
        return signedInUser;
    })
    .catch((error) => {
        const loginError ={
                success:false,
                errorMessage : error.message,
                isLoggedIn: false
            }
        return loginError;
    });
}


export const googleLogin = ()=>{
    const googleProvider = new GoogleAuthProvider();
    return signInWithPopup(auth, googleProvider)
    .then((result) => {
        // This gives you a Google Access Token. You can use it to access the Google API.
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential.accessToken;
        // The signed-in user info.
        const userInfo = result.user;
        const signedInUser = {
            success:true,
            isLoggedIn:true,
            user:{
                uid: userInfo.uid,
                name:userInfo.displayName,
                email: userInfo.email,
                photoURL:userInfo.photoURL,

            }
        }
        storeAuthToken();
        return signedInUser;
    }).catch((error) => {
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        const loginError ={
            success:false,
            errorMessage : error.message,
            isLoggedIn: false
        }
        return loginError;
    });
}

// sign-out user
export const signoutUser = ()=>{
    return signOut(auth)
    .then(() => {
    // Sign-out successful.
    const logOutUser = {success:true, isLoggedIn: false};
    sessionStorage.removeItem('token')
        return logOutUser;
    })
    .catch((error) => {
    // An error happened.
    return error
    });
}

// update user
function updateUser(userName, image){
    updateProfile(auth.currentUser, {
    displayName: userName, photoURL: image
    }).then(() => {
        console.log('User Updated successfully');
    }).catch((error) => {
        console.log('User Update failed',error);
    });
}

const verifyEmail = ()=>{
    sendEmailVerification(auth.currentUser)
    .then(() => {
        // Email verification sent!
        // ...
        return 'We have sent you an email.'
    });
}

// set password
export const resetPassword = (email)=>{
    return sendPasswordResetEmail(auth, email)
    .then(() => {
        return 'We have sent you an email to reset you password';
    })
    .catch((error) => {
        const errorMessage = error.message;
        return errorMessage;
    });
}

// token
const storeAuthToken = ()=>{
    auth.currentUser.getIdToken(/* forceRefresh */ true).then(function(idToken) {
    // Send token to your backend via HTTPS
    sessionStorage.setItem('token',idToken)
    }).catch(function(error) {
        return error
    });
}

