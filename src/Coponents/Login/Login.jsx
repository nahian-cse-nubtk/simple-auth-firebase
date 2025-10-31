import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../../Firebase/firebase.config';
import { GithubAuthProvider } from 'firebase/auth';

const googleProvider = new GoogleAuthProvider();
const gitHubProvider = new GithubAuthProvider();
const Login = () => {
    const [user, setUser] = useState(null);

    const handleSignIN =()=>{

        signInWithPopup(auth, googleProvider)
        .then((result)=>{
            console.log(result.user)
            setUser(result.user);
        })
        .catch((error)=>{
            console.log(error);
        })
    }

    const handleSignOut =()=>{
        signOut(auth)
        .then(()=>{
            console.log('signout successful')
            setUser(null);
    })
        .catch((error)=>{
            console.log(error);
        })
    }

    const handleGitHubSignin =()=>{
        signInWithPopup(auth, gitHubProvider )
        .then((result)=>{
            // console.log(result.user.providerData[0]);
            setUser(result.user.providerData[0])
        })
        .catch((error)=>{
            console.log(error);
        })

    }


    return (
        <div>
            <h1>This is login page</h1>
            {
                user? <button onClick={handleSignOut}>Sign Out</button>:<><button onClick={handleSignIN}>Sign in with Google</button> <button onClick={handleGitHubSignin}>Sign in with github</button></>
            }

            { user&&<div>
                    <h2>{user.displayName}</h2>
                    <h3>{user.email}</h3>
                    <img src={user.photoURL} alt="" />

                </div>
            }


        </div>
    );
};

export default Login;