import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Footer Links Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
                    {/* Services Column */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-4 tracking-wide uppercase">
                            Services
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Furniture design
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Interior design
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Architecture
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Outdoors
                                </a>
                            </li>

                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-4 tracking-wide uppercase">
                            Company
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    About Us
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Our designers
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Design philosophy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Stores Column */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-4 tracking-wide uppercase">
                            Stores
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Store list
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Site map
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Legal notice
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Privacy policy
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Social Column */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-4 tracking-wide uppercase">
                            Social
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Facebook
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Twitter
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    Instagram
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                                    LinkedIn
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section with Logo and CTA */}
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200">
                    {/* Logo */}
                    <div className="mb-6 md:mb-0">
                        <h2 className="text-2xl font-light tracking-tight text-gray-900">
                            KlinFurniture
                        </h2>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                        <button className="px-6 py-2.5 text-sm text-gray-700 hover:text-gray-900 transition-colors">
                            SIGN IN
                        </button>
                        <button className="px-6 py-2.5 text-sm bg-gray-900 text-white hover:bg-gray-800 transition-colors">
                            SIGN UP NOW
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;