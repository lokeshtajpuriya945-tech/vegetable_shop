
import React, { useState } from 'react';

const Contact = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        number: "",
        subject: "",
        message: ""
    })

    const changeHandler = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        }
        )

    }

    const submitHandler = (e) => {
        e.preventDefault();
        alert("From successfully send.")
        console.log(form);
        setForm({
            name: "",
            email: "",
            number: "",
            subject: "",
            message: ""

        })


    }

    return (
        <div className="bg-white min-h-screen">

            {/* Page Heading */}
            <div className="text-center py-14 px-4">
                <p className="text-green-700 font-semibold uppercase tracking-widest text-sm">
                    We are here to help
                </p>

                <h1 className="text-4xl font-bold text-green-800 mt-3">
                    Contact to Shopcart
                </h1>

                <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                    Have a question, suggestion or need help with your order?
                    Send us a message and we'll get back to you.
                </p>

                <div className="w-20 h-1 bg-green-800 mx-auto mt-6 rounded-full"></div>
            </div>

            {/* Main Contact Section */}
            <div className="max-w-6xl mx-auto px-5 pb-16">

                <div className="grid grid-cols-1 md:grid-cols-5 gap-8">

                    {/* Left Contact Information */}
                    <div className="md:col-span-2 bg-white border border-green-800 rounded-xl p-7">

                        <h2 className="text-2xl font-bold text-green-800">
                            Get In Touch
                        </h2>

                        <p className="text-gray-500 text-sm mt-3 leading-6">
                            We value your feedback. Contact our team for
                            product inquiries, delivery information and support.
                        </p>

                        <div className="mt-9 space-y-7">

                            <div className="flex gap-4">
                                <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-green-50 border border-green-200 rounded-lg text-green-800 font-bold">
                                    @
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">Email Address</h3>
                                    <p className="text-gray-500 text-sm mt-1">support@foodhub.com</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-green-50 border border-green-200 rounded-lg text-green-800 font-bold">
                                    P
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">Phone Number</h3>
                                    <p className="text-gray-500 text-sm mt-1">+977 9800000000</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-green-50 border border-green-200 rounded-lg text-green-800 font-bold">
                                    L
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">Our Location</h3>
                                    <p className="text-gray-500 text-sm mt-1">Nepal</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-green-50 border border-green-200 rounded-lg text-green-800 font-bold">
                                    H
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">Working Hours</h3>
                                    <p className="text-gray-500 text-sm mt-1">Sunday - Friday</p>
                                    <p className="text-gray-500 text-sm">9:00 AM - 6:00 PM</p>
                                </div>
                            </div>

                        </div>

                        <hr className="border-green-200 my-8" />

                        <p className="text-green-800 font-semibold">
                            FoodHub – Freshness You Can Trust.
                        </p>

                    </div>

                    {/* Right Contact Form */}
                    <div className="md:col-span-3 border border-gray-200 rounded-xl p-7 md:p-9 shadow-sm">

                        <h2 className="text-2xl font-bold text-green-800">
                            Send Us a Message
                        </h2>

                        <p className="text-gray-500 text-sm mt-2 mb-7">
                            Fill out the form below to contact our team.
                        </p>


                        {/* --------------FROM--------------------  */}
                        <form className="space-y-5"
                            onSubmit={submitHandler}
                        >

                            {/* Name */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name='name'
                                    value={form.name}
                                    onChange={changeHandler}
                                    placeholder="Enter your full name"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-green-800 focus:ring-1 focus:ring-green-800 transition"
                                />
                            </div>

                            {/* Email and Phone */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        name='email'
                                        value={form.email}
                                        onChange={changeHandler}
                                        placeholder="example@gmail.com"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-green-800 focus:ring-1 focus:ring-green-800 transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Phone Number
                                    </label>
                                    <input
                                        type="text"
                                        name='number'
                                        value={form.number}
                                        onChange={changeHandler}
                                        placeholder="Your phone number"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-green-800 focus:ring-1 focus:ring-green-800 transition"
                                    />
                                </div>
                            </div>

                            {/* Subject */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Subject
                                </label>
                                <select
                                    defaultValue=""
                                    name='subject'
                                    value={form.subject}
                                    onChange={changeHandler}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-green-800 text-gray-500"
                                >
                                    <option value="" disabled>Select a subject</option>
                                    <option value="order">Order Inquiry</option>
                                    <option value="delivery">Delivery Issue</option>
                                    <option value="product">Product Information</option>
                                    <option value="feedback">Feedback</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Your Message
                                </label>
                                <textarea
                                    name='message'
                                    value={form.message}
                                    onChange={changeHandler}
                                    rows="5"
                                    placeholder="Write your message here..."
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-green-800 focus:ring-1 focus:ring-green-800 resize-none transition"
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full bg-green-800 hover:bg-green-900 text-white font-semibold py-3 rounded-lg transition duration-300"
                            >
                                Send Message →
                            </button>

                        </form>


                    </div>

                </div>
            </div>

        </div>
    );
};

export default Contact;
