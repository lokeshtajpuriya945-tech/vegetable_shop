
import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className="bg-white min-h-screen">

            {/* Hero Section */}
            <section className="text-center py-16 px-5 bg-green-50 border-b border-green-200">
                <p className="text-green-700 font-semibold uppercase tracking-widest text-sm">
                    Welcome to FoodHub
                </p>

                <h1 className="text-4xl md:text-5xl font-bold text-green-800 mt-4">
                    Freshness You Can Trust
                </h1>

                <p className="max-w-2xl mx-auto text-gray-600 mt-5 leading-7">
                    Your trusted online grocery shopping destination.
                    We make everyday shopping easier by bringing fresh
                    groceries and essential products to your doorstep.
                </p>

                <Link to={'/'}
                    
                    className="inline-block mt-7 bg-green-800 hover:bg-green-900 text-white px-8 py-3 rounded-lg transition"
                >
                    Explore Products →
                </Link>
            </section>


            {/* About Company */}
            <section className="max-w-6xl mx-auto px-5 py-16">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    <div>
                        <p className="text-green-700 font-semibold uppercase tracking-widest text-sm">
                            Who We Are
                        </p>

                        <h2 className="text-3xl font-bold text-green-800 mt-3">
                            About Our Company
                        </h2>

                        <p className="text-gray-600 mt-5 leading-7">
                            FoodHub is an online grocery shopping platform
                            designed to make shopping simple, convenient
                            and accessible.
                        </p>

                        <p className="text-gray-600 mt-4 leading-7">
                            Our platform allows customers to explore different
                            product categories, view product details, add items
                            to their cart and place orders easily.
                        </p>

                        <p className="text-gray-600 mt-4 leading-7">
                            We aim to provide a smooth shopping experience
                            with quality products and reliable customer service.
                        </p>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
                        <h3 className="text-3xl font-bold text-green-800">
                            FoodHub
                        </h3>

                        <p className="text-gray-600 mt-4 leading-7">
                            Your everyday grocery shopping partner.
                            Simple shopping, fresh choices and convenient service.
                        </p>

                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <div className="bg-white rounded-lg p-5 border border-green-200">
                                <h4 className="text-green-800 font-bold text-xl">Easy</h4>
                                <p className="text-gray-500 text-sm mt-1">Shopping</p>
                            </div>

                            <div className="bg-white rounded-lg p-5 border border-green-200">
                                <h4 className="text-green-800 font-bold text-xl">Fresh</h4>
                                <p className="text-gray-500 text-sm mt-1">Products</p>
                            </div>
                        </div>
                    </div>

                </div>
            </section>


            {/* Mission and Vision */}
            <section className="bg-gray-50 py-16 px-5">

                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-green-800">
                            Our Mission & Vision
                        </h2>

                        <p className="text-gray-500 mt-3">
                            What drives us and where we want to go.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        <div className="bg-white border border-green-200 border-l-4 border-l-green-800 rounded-xl p-8">
                            <h3 className="text-2xl font-bold text-green-800">
                                Our Mission
                            </h3>

                            <p className="text-gray-600 mt-4 leading-7">
                                To make grocery shopping easier and more
                                convenient by providing customers with a
                                simple online platform to discover and
                                purchase everyday essentials.
                            </p>
                        </div>

                        <div className="bg-white border border-green-200 border-l-4 border-l-green-800 rounded-xl p-8">
                            <h3 className="text-2xl font-bold text-green-800">
                                Our Vision
                            </h3>

                            <p className="text-gray-600 mt-4 leading-7">
                                To become a trusted online grocery shopping
                                destination known for convenience, quality
                                products and customer satisfaction.
                            </p>
                        </div>

                    </div>
                </div>
            </section>


            {/* How To Use Website */}
            <section className="max-w-6xl mx-auto px-5 py-16">

                <div className="text-center mb-12">
                    <p className="text-green-700 font-semibold uppercase tracking-widest text-sm">
                        Shopping Guide
                    </p>

                    <h2 className="text-3xl font-bold text-green-800 mt-3">
                        How to Use FoodHub
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Follow these simple steps to shop with us.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

                    {[
                        {
                            number: '01',
                            title: 'Explore Products',
                            description: 'Browse our grocery categories and discover products you need.'
                        },
                        {
                            number: '02',
                            title: 'Select Products',
                            description: 'View product details, prices and choose your favorite items.'
                        },
                        {
                            number: '03',
                            title: 'Add to Cart',
                            description: 'Add your selected products to the shopping cart.'
                        },
                        {
                            number: '04',
                            title: 'Place Order',
                            description: 'Review your cart and proceed to checkout to complete your order.'
                        }
                    ].map((step, index) => (
                        <div
                            key={index}
                            className="border border-green-200 rounded-xl p-6 hover:border-green-800 hover:shadow-md transition"
                        >
                            <span className="text-4xl font-bold text-green-800">
                                {step.number}
                            </span>

                            <h3 className="text-lg font-bold text-gray-800 mt-5">
                                {step.title}
                            </h3>

                            <p className="text-sm text-gray-500 leading-6 mt-3">
                                {step.description}
                            </p>
                        </div>
                    ))}

                </div>
            </section>


            {/* Why Choose Us */}
            <section className="bg-green-50 py-16 px-5 border-y border-green-200">

                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-green-800">
                            Why Choose FoodHub?
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Making your everyday shopping experience better.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">

                        {[
                            {
                                title: 'Easy Shopping',
                                description: 'Browse and select your favorite products from anywhere.'
                            },
                            {
                                title: 'Product Variety',
                                description: 'Explore grocery, dairy, beverages, fruits and vegetables.'
                            },
                            {
                                title: 'Simple Experience',
                                description: 'Enjoy a user-friendly website with easy navigation.'
                            },
                            {
                                title: 'Convenient Cart',
                                description: 'Manage your selected products in one place.'
                            },
                            {
                                title: 'Customer Support',
                                description: 'Contact our team whenever you need assistance.'
                            },
                            {
                                title: 'Everyday Essentials',
                                description: 'Find products for your daily household needs.'
                            }
                        ].map((item, index) => (
                            <div key={index} className="bg-white border border-green-200 rounded-xl p-6">
                                <h3 className="text-lg font-bold text-green-800">
                                    {item.title}
                                </h3>

                                <p className="text-gray-500 text-sm mt-3 leading-6">
                                    {item.description}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* Final CTA */}
            <section className="text-center py-16 px-5">

                <h2 className="text-3xl font-bold text-green-800">
                    Start Shopping with FoodHub
                </h2>

                <p className="text-gray-500 mt-4">
                    Discover everyday essentials and enjoy a simple shopping experience.
                </p>

                <Link
                    to="/"
                    className="inline-block mt-7 bg-green-800 hover:bg-green-900 text-white px-8 py-3 rounded-lg transition"
                >
                    Shop Now →
                </Link>

            </section>

        </div>
    );
};

export default About;
