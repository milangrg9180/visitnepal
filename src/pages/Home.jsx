import Hero from '../components/Hero';
import BlogCard from '../components/BlogCard';
import { getFeaturedPosts, blogPosts } from '../data/posts';
import { Sparkles, TrendingUp } from 'lucide-react';

const Home = () => {
    const featuredPosts = getFeaturedPosts();
    const recentPosts = blogPosts.slice(3, 6);

    return (
        <div>
            <Hero />
            <section id="highlights" className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12 animate-slide-up">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <Sparkles className="w-6 h-6 text-nepal-crimson" />
                            <h2 className="text-3xl md:text-4xl font-display font-bold nepal-gradient">Featured Stories</h2>
                        </div>
                        <p className="text-white/80 text-lg max-w-2xl mx-auto">
                            Discover the most inspiring journeys and experiences from across Nepal
                        </p>
                    </div>

                    <div className="mb-8 animate-slide-up">
                        <BlogCard post={featuredPosts[0]} featured={true} />
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {featuredPosts.slice(1).map((post) => (
                            <div key={post.id} className="animate-slide-up">
                                <BlogCard post={post} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 px-4 glass-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <TrendingUp className="w-6 h-6 text-nepal-blue" />
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-800">Recent Adventures</h2>
                        </div>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Fresh stories and guides to help you plan your perfect Nepal adventure
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {recentPosts.map((post) => (
                            <div key={post.id}>
                                <BlogCard post={post} />
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <a href="/blog" className="inline-block px-8 py-4 bg-gradient-to-r from-nepal-blue to-nepal-crimson text-white rounded-full font-bold text-lg btn-glow hover:shadow-2xl transition-all">
                            View All Stories
                        </a>
                    </div>
                </div>
            </section>

            <section id="about" className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="glass-white p-8 rounded-2xl">
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-800 mb-6">Why Visit Nepal?</h2>
                            <p className="text-gray-600 text-lg mb-4">
                                Nepal is a land of contrasts and wonders. Home to eight of the world's ten highest mountains,
                                including Mount Everest, it offers unparalleled trekking and mountaineering opportunities.
                            </p>
                            <p className="text-gray-600 text-lg mb-4">
                                But Nepal is more than just mountains. From the ancient temples of Kathmandu Valley to the
                                wildlife-rich jungles of Chitwan, from the serene lakes of Pokhara to the birthplace of Buddha
                                in Lumbini, every corner tells a story.
                            </p>
                            <p className="text-gray-600 text-lg">
                                Whether you seek spiritual enlightenment, adrenaline-pumping adventures, or simply want to
                                immerse yourself in a rich and vibrant culture, Nepal welcomes you with open arms and warm smiles.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="glass p-6 rounded-2xl text-white text-center hover:scale-105 transition-transform">
                                <div className="text-4xl font-bold mb-2">8</div>
                                <div className="text-sm">Highest Peaks</div>
                            </div>
                            <div className="glass p-6 rounded-2xl text-white text-center hover:scale-105 transition-transform">
                                <div className="text-4xl font-bold mb-2">10</div>
                                <div className="text-sm">UNESCO Sites</div>
                            </div>
                            <div className="glass p-6 rounded-2xl text-white text-center hover:scale-105 transition-transform">
                                <div className="text-4xl font-bold mb-2">125+</div>
                                <div className="text-sm">Ethnic Groups</div>
                            </div>
                            <div className="glass p-6 rounded-2xl text-white text-center hover:scale-105 transition-transform">
                                <div className="text-4xl font-bold mb-2">123</div>
                                <div className="text-sm">Languages</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="contact" className="py-20 px-4 glass-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-800 mb-6">Ready for Your Nepal Adventure?</h2>
                    <p className="text-gray-600 text-lg mb-8">
                        Start planning your journey to the roof of the world. Get travel tips, trekking guides,
                        and cultural insights delivered to your inbox.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                        <input type="email" placeholder="Enter your email" className="px-6 py-3 rounded-full border-2 border-gray-300 focus:border-nepal-blue focus:outline-none flex-grow" />
                        <button className="px-8 py-3 bg-gradient-to-r from-nepal-blue to-nepal-crimson text-white rounded-full font-bold btn-glow hover:shadow-xl transition-all">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
