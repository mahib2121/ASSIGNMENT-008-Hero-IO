// import { createUserWithEmailAndPassword } from 'firebase/auth';
// import React, { useState } from 'react';
// import { auth } from '../Utility/firebase.init';
// import { ToastContainer, toast } from 'react-toastify';

// const Registor = () => {
//     const [error, setError] = useState('')
//     const [Succ, SetSucc] = useState(false)

//     const handleRegsitrot = (e) => {
//         e.preventDefault()
//         const email = e.target.email.value
//         const password = e.target.password.value
//         console.log("Regsirot Btn Cliedk", email, password)

//         // reset statusr 
//         setError('');
//         SetSucc(false);

//         createUserWithEmailAndPassword(auth, email, password)
//             .then(res => {
//                 console.log('After Creation Account', res.user)
//                 SetSucc(true)

//             })
//             .catch((error) => {
//                 setError(error.message)
//             })
//     }
//     return (
//         <div>
//             <div className="hero bg-base-200 min-h-screen">
//                 <div className="hero-content flex-col lg:flex-row-reverse">
//                     <div className="text-center lg:text-left">
//                         <h1 className="text-5xl font-bold">Register now!</h1>
//                     </div>
//                     <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
//                         <div className="card-body">
//                             <form onSubmit={handleRegsitrot}>
//                                 <fieldset className="fieldset">
//                                     <label className="label">Email</label>
//                                     <input type="email" className="input" placeholder="Email" name='email' />
//                                     <label className="label">Password</label>
//                                     <input type="password" className="input" placeholder="Password" name='password' />
//                                     <button className="btn btn-neutral mt-4">Register</button>
//                                 </fieldset>
//                                 {
//                                     error && <p className='text-red-800'>{error} </p>
//                                 }
//                                 {
//                                     Succ && <p className='text-green-800'>  </p>
//                                 }
//                             </form>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//             <ToastContainer />
//         </div>
//     );
// };

// export default Registor;

import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../Utility/firebase.init';
import { ToastContainer, toast } from 'react-toastify';


const Register = () => {
    const [error, setError] = useState('');

    const handleRegister = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        const passwordPattern = /^.{6,}$/
        if (!passwordPattern.test(password)) {
            toast.error("Set Strong Passowrd with mimimum 6 diigts ❌")
            return
        }


        setError('');

        createUserWithEmailAndPassword(auth, email, password)
            .then((res) => {
                toast.success('Account created successfully');
                console.log('User:', res.user);
            })
            .catch((error) => {
                setError(error.message);
                toast.error(error.message);
            });
    };

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Register now!</h1>
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleRegister}>
                            <fieldset className="fieldset">
                                <label className="label">Email</label>
                                <input type="email" className="input" placeholder="Email" name="email" required />
                                <label className="label">Password</label>
                                <input type="password" className="input" placeholder="Password" name="password" required />
                                <button className="btn btn-neutral mt-4">Register</button>
                            </fieldset>
                            {error && <p className="text-red-800 mt-2">{error}</p>}
                        </form>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Register;
