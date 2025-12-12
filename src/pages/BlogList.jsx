import { useState } from 'react';
import BlogCard from '../components/BlogCard';
import { blogPosts } from '../data/posts';
import { Search, Filter } from 'lucide-react';

const BlogList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Trekking', 'Culture', 'Nature', 'Wildlife'];

    const filteredPosts = blogPosts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen pt-24 pb-20 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12 animate-slide-up">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Travel Stories & Guides</h1>
                    <p className="text-white/80 text-lg max-w-2xl mx-auto">
                        Explore our collection of travel stories, trekking guides, and cultural insights from Nepal
                    </p>
                </div>

                <div className="glass-white p-6 rounded-2xl mb-12 animate-slide-up">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-grow relative">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search stories, destinations, or tags..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-full focus:border-nepal-blue focus:outline-none transition-colors"
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <Filter className="text-gray-600 w-5 h-5" />
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="px-6 py-3 border-2 border-gray-200 rounded-full focus:border-nepal-blue focus:outline-none cursor-pointer transition-colors"
                            >
                                {categories.map((category) => (
                                    <option key={category} value={category}>{category}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {(searchTerm || selectedCategory !== 'All') && (
                        <div className="mt-4 flex flex-wrap gap-2 items-center">
                            <span className="text-sm text-gray-600">Active filters:</span>
                            {searchTerm && (
                                <span className="px-3 py-1 bg-nepal-himalaya text-nepal-blue text-sm rounded-full">
                                    Search: "{searchTerm}"
                                </span>
                            )}
                            {selectedCategory !== 'All' && (
                                <span className="px-3 py-1 bg-nepal-himalaya text-nepal-blue text-sm rounded-full">
                                    Category: {selectedCategory}
                                </span>
                            )}
                            <button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }} className="text-sm text-nepal-crimson hover:underline">
                                Clear all
                            </button>
                        </div>
                    )}
                </div>

                <div className="mb-6">
                    <p className="text-white/80 text-lg">
                        Showing <span className="font-bold text-white">{filteredPosts.length}</span> {filteredPosts.length === 1 ? 'story' : 'stories'}
                    </p>
                </div>

                {filteredPosts.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPosts.map((post, index) => (
                            <div key={post.id} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                                <BlogCard post={post} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="glass-white p-12 rounded-2xl text-center">
                        <p className="text-gray-600 text-lg mb-4">No stories found matching your criteria.</p>
                        <button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }} className="px-6 py-3 bg-nepal-blue text-white rounded-full font-semibold hover:bg-nepal-crimson transition-colors">
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BlogList;
