import { Mountain, Facebook, Instagram, Twitter, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="glass-white mt-20 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                            <Mountain className="w-8 h-8 text-nepal-blue" />
                            <span className="text-2xl font-display font-bold nepal-gradient">Visit Nepal</span>
                        </div>
                        <p className="text-gray-600 mb-4 max-w-md">
                            Discover the magic of the Himalayas. From ancient temples to breathtaking mountain peaks,
                            Nepal offers an unforgettable journey for every traveler.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 rounded-full bg-nepal-blue text-white hover:bg-nepal-crimson transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-nepal-blue text-white hover:bg-nepal-crimson transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-nepal-blue text-white hover:bg-nepal-crimson transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-nepal-blue text-white hover:bg-nepal-crimson transition-colors">
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-800 mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/" className="text-gray-600 hover:text-nepal-crimson transition-colors">Home</Link></li>
                            <li><Link to="/blog" className="text-gray-600 hover:text-nepal-crimson transition-colors">Blog</Link></li>
                            <li><a href="#about" className="text-gray-600 hover:text-nepal-crimson transition-colors">About Nepal</a></li>
                            <li><a href="#contact" className="text-gray-600 hover:text-nepal-crimson transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-800 mb-4">Categories</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-600 hover:text-nepal-crimson transition-colors">Trekking</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-nepal-crimson transition-colors">Culture</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-nepal-crimson transition-colors">Wildlife</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-nepal-crimson transition-colors">Nature</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-600">
                    <p>&copy; {new Date().getFullYear()} Visit Nepal. All rights reserved.</p>
                    <p className="mt-2 text-sm">Made with ❤️ for travelers worldwide</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
