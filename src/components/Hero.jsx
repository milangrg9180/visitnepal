import { Link } from 'react-router-dom';
import { Mountain, Compass, Heart, MapPin } from 'lucide-react';

const Hero = () => {
    return (
        <div className="hero-bg min-h-screen flex items-center justify-center pt-20 px-4">
            <div className="max-w-6xl mx-auto text-center animate-slide-up">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight">
                    Discover the Magic of
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-300 to-yellow-400">
                        Nepal
                    </span>
                </h1>

                <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto">
                    From the peaks of the Himalayas to ancient temples, embark on a journey
                    through one of the world's most enchanting destinations.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                    <Link to="/blog" className="px-8 py-4 bg-white text-nepal-blue rounded-full font-bold text-lg btn-glow hover:shadow-2xl transition-all">
                        Explore Stories
                    </Link>
                    <a href="#highlights" className="px-8 py-4 glass border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-nepal-blue transition-all">
                        Learn More
                    </a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                    <div className="glass p-6 rounded-2xl text-white hover:scale-105 transition-transform">
                        <Mountain className="w-10 h-10 mx-auto mb-3 animate-float" />
                        <h3 className="font-bold text-lg mb-1">Trekking</h3>
                        <p className="text-sm text-white/80">Epic Adventures</p>
                    </div>
                    <div className="glass p-6 rounded-2xl text-white hover:scale-105 transition-transform">
                        <MapPin className="w-10 h-10 mx-auto mb-3 animate-float" style={{ animationDelay: '0.2s' }} />
                        <h3 className="font-bold text-lg mb-1">Culture</h3>
                        <p className="text-sm text-white/80">Rich Heritage</p>
                    </div>
                    <div className="glass p-6 rounded-2xl text-white hover:scale-105 transition-transform">
                        <Compass className="w-10 h-10 mx-auto mb-3 animate-float" style={{ animationDelay: '0.4s' }} />
                        <h3 className="font-bold text-lg mb-1">Nature</h3>
                        <p className="text-sm text-white/80">Pristine Beauty</p>
                    </div>
                    <div className="glass p-6 rounded-2xl text-white hover:scale-105 transition-transform">
                        <Heart className="w-10 h-10 mx-auto mb-3 animate-float" style={{ animationDelay: '0.6s' }} />
                        <h3 className="font-bold text-lg mb-1">Experience</h3>
                        <p className="text-sm text-white/80">Life-Changing</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
