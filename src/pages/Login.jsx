
import React from 'react';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const Login = () => {
    const [form, setFrom] = useState({
        email: "",
        password: "",
    })
    const changeHandler = (e) => {
        setFrom({
            ...form, 
            [e.target.name]:e.target.value
        })

    }
    const submitHandler = (e) => {
        e.preventDefault();
        alert("Successfully login.")
        console.log(form);
        setFrom({
            email: "",
            password: "",
        })


    }
    return (
        <form onSubmit={submitHandler}>
            <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4 py-10">

                <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

                    <h1 className="text-3xl font-bold text-center text-gray-800">
                        Welcome Back
                    </h1>

                    <p className="text-center text-gray-500 mt-2 mb-8">
                        Login to continue shopping.
                    </p>

                    <div className="space-y-5">

                        {/* Email */}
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

                        {/* Password */}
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

                        {/* Remember and Forgot */}
                        <div className="flex justify-between items-center text-sm">

                            <label className="flex items-center gap-2 text-gray-600">
                                <input type="checkbox" />
                                Remember me
                            </label>

                            <Link
                                to="/"
                                className="text-green-800 font-semibold hover:underline"
                            >
                                Forgot Password?
                            </Link>

                        </div>

                        {/* Login Button */}
                        <button type='submit' className="w-full bg-green-800 text-white font-semibold py-3 rounded-lg hover:bg-green-900 transition-all">
                            LOGIN
                        </button>

                    </div>

                    {/* Signup */}
                    <p className="text-center text-gray-500 mt-7 text-sm">
                        Don't have an account?

                        <Link
                            to="/signup"
                            className="text-green-800 font-bold ml-1"
                        >
                            Sign Up
                        </Link>
                    </p>

                </div>
            </div>
        </form>
    );
};

export default Login;