import React, { useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth } from '../Firebase/firebase.config';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);

    // create user with email and password
    const createUser = (email, password)=>{
        return createUserWithEmailAndPassword(auth, email, password);

    }
    // login user with email and password
    const signInUser = (email, password)=>{
        return signInWithEmailAndPassword(auth, email, password);
    }
    // sign in user with google
    const signInWithGoogle = ()=>{
        return signInWithPopup(auth, googleProvider);
    }

    const authInfo = {
        user,
        setUser,
        createUser,
        signInUser,
        signInWithGoogle

    }
    return <AuthContext value={authInfo}>
        {children}
    </AuthContext>;
};

export default AuthProvider;