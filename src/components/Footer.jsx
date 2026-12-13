
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white text-gray-700 border-t-2 border-green-800 ">

            <div className="max-w-7xl mx-auto px-6 py-12">

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

                    {/* Brand */}
                    <div>
                        <h2 className="text-2xl font-bold text-green-800">
                            Shopcart
                        </h2>
                        <p className="text-gray-500 mt-4 text-sm leading-6">
                            Fresh groceries, quality products and everyday
                            essentials delivered to your doorstep.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-green-800">
                            Quick Links
                        </h3>
                        <ul className="space-y-3 text-gray-600 text-sm">
                            <li><Link to="/" className="hover:text-green-700 transition">Home</Link></li>
                            <li><Link to="/menu" className="hover:text-green-700 transition">Shop</Link></li>
                            <li><Link to="/about" className="hover:text-green-700 transition">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-green-700 transition">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-green-800">
                            Categories
                        </h3>
                        <ul className="space-y-3 text-gray-600 text-sm">
                            <li>Grocery</li>
                            <li>Dairy Products</li>
                            <li>Beverages</li>
                            <li>Vegetables & Fruits</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-green-800">
                            Contact Us
                        </h3>
                        <ul className="space-y-3 text-gray-600 text-sm">
                            <li>Email: support@foodhub.com</li>
                            <li>Phone: +977 9800000000</li>
                            <li>Location: Nepal</li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Divider */}
                <hr className="border-green-800 my-8" />

                {/* Copyright */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
                    <p>
                        © 2026 <span className="text-green-800 font-semibold">FoodHub</span>. All Rights Reserved.
                    </p>

                    <p className="text-green-800 font-medium">
                        Freshness You Can Trust.
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
