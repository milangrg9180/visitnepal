import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mountain, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar-animate fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-white shadow-lg' : 'bg-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 md:h-20">
                    <Link to="/" className="flex items-center space-x-2 group">
                        <Mountain className={`w-8 h-8 transition-colors ${isScrolled ? 'text-nepal-blue' : 'text-white'
                            } group-hover:text-nepal-crimson`} />
                        <span className={`text-xl md:text-2xl font-display font-bold transition-colors ${isScrolled ? 'text-gray-800' : 'text-white'
                            }`}>
                            Visit Nepal
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className={`font-medium transition-colors hover:text-nepal-crimson ${isScrolled ? 'text-gray-700' : 'text-white'
                            }`}>
                            Home
                        </Link>
                        <Link to="/blog" className={`font-medium transition-colors hover:text-nepal-crimson ${isScrolled ? 'text-gray-700' : 'text-white'
                            }`}>
                            Blog
                        </Link>
                        <a href="#about" className={`font-medium transition-colors hover:text-nepal-crimson ${isScrolled ? 'text-gray-700' : 'text-white'
                            }`}>
                            About
                        </a>
                        <a href="#contact" className={`px-6 py-2 bg-gradient-to-r from-nepal-blue to-nepal-crimson text-white rounded-full font-semibold btn-glow hover:shadow-xl transition-all`}>
                            Plan Trip
                        </a>
                    </div>

                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className={`md:hidden p-2 rounded-lg transition-colors ${isScrolled ? 'text-gray-700' : 'text-white'
                            }`}
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {isMobileMenuOpen && (
                    <div className="md:hidden pb-4 animate-slide-up">
                        <Link to="/" className={`block py-2 font-medium transition-colors hover:text-nepal-crimson ${isScrolled ? 'text-gray-700' : 'text-white'
                            }`} onClick={() => setIsMobileMenuOpen(false)}>
                            Home
                        </Link>
                        <Link to="/blog" className={`block py-2 font-medium transition-colors hover:text-nepal-crimson ${isScrolled ? 'text-gray-700' : 'text-white'
                            }`} onClick={() => setIsMobileMenuOpen(false)}>
                            Blog
                        </Link>
                        <a href="#about" className={`block py-2 font-medium transition-colors hover:text-nepal-crimson ${isScrolled ? 'text-gray-700' : 'text-white'
                            }`}>
                            About
                        </a>
                        <a href="#contact" className="block mt-2 px-6 py-2 bg-gradient-to-r from-nepal-blue to-nepal-crimson text-white rounded-full font-semibold text-center">
                            Plan Trip
                        </a>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
