import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../Utility/firebase.init';
import { ToastContainer, toast } from 'react-toastify';

const LoginPage = () => {
    const [error, setError] = useState('');
    const handleLogin = e => {

        e.preventDefault();
        const email = e.target.email.value
        const password = e.target.password.value

        console.log(email, password)
        setError('')
        signInWithEmailAndPassword(auth, email, password)
            .then((res) => {
                toast.success('Account login successfully');
                console.log('User:', res.user);
            })
            .catch((error) => {
                setError(error.message);
                toast.error(error.message);
            });
    }
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">

                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleLogin}>
                            <fieldset className="fieldset">
                                <label className="label">Email</label>
                                <input type="email" className="input" placeholder="Email" name="email" required />
                                <label className="label">Password</label>
                                <input type="password" className="input" placeholder="Password" name="password" required />
                                <button className="btn btn-neutral mt-4">Login</button>
                            </fieldset>

                        </form>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default LoginPage;