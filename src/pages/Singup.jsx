import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Signup = () => {
    const [form, setFrom] = useState({
        name: "",
        email: "",
        password: "",
        cmf_password: "",
    })
    const changeHandler = (e) => {
        setFrom({
            ...form,
            [e.target.name]: e.target.value
        })

    }
    const submitHandler = (e) => {
        e.preventDefault();
        alert("Successfully signup.")
        console.log(form);
        setFrom({
            name: "",
            email: "",
            password: "",
            cmf_password: "",
        })


    }

    return (
        <form onSubmit={submitHandler}>
            <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4 py-10">

                <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

                    <h1 className="text-3xl font-bold text-center text-gray-800">
                        Create Account
                    </h1>

                    <p className="text-center text-gray-500 mt-2 mb-8">
                        Create your account and start shopping.
                    </p>

                    <div className="space-y-5">

                        <div>
                            <label className="block text-sm font-semibold mb-2">
                                Full Name
                            </label>
                            <input
                                type="text"
                                name='name'
                                value={form.name}
                                onChange={changeHandler}
                                placeholder="Enter your name"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                name='email'
                                value={form.email}
                                onChange={changeHandler}
                                placeholder="Enter your email"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                name='password'
                                value={form.password}
                                onChange={changeHandler}
                                placeholder="Enter your password"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2">
                                Confirm Password
                            </label>
                            <input
                                name='cmf_password'
                                value={form.cmf_password}
                                onChange={changeHandler}
                                type="password"
                                placeholder="Confirm your password"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
                            />
                        </div>

                        <button
                        type='submit'
                        className="w-full bg-green-800 text-white font-semibold py-3 rounded-lg hover:bg-green-900 transition-all">
                            SIGN UP
                        </button>

                    </div>

                    <p className="text-center text-gray-500 mt-7 text-sm">
                        Already have an account?
                        <Link to="/login" className="text-green-800 font-bold ml-1">
                            Login
                        </Link>
                    </p>

                </div>
            </div>
        </form>
    );
};

export default Signup;