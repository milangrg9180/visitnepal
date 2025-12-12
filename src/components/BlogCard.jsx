import { Link } from 'react-router-dom';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';

const BlogCard = ({ post, featured = false }) => {
    return (
        <Link to={`/blog/${post.id}`}>
            <div className={`card-hover glass-white rounded-2xl overflow-hidden ${featured ? 'md:flex md:flex-row' : ''}`}>
                <div className={`relative image-overlay ${featured ? 'md:w-1/2' : 'h-48 sm:h-56'}`}>
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-nepal-blue text-white text-sm font-semibold rounded-full">
                            {post.category}
                        </span>
                    </div>
                </div>

                <div className={`p-6 ${featured ? 'md:w-1/2 md:flex md:flex-col md:justify-center' : ''}`}>
                    <h3 className={`font-display font-bold text-gray-800 mb-3 line-clamp-2 hover:text-nepal-crimson transition-colors ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
                        {post.title}
                    </h3>

                    <p className={`text-gray-600 mb-4 line-clamp-2 ${featured ? 'text-base md:text-lg' : 'text-sm'}`}>
                        {post.excerpt}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                        <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{post.readTime}</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag, index) => (
                            <span key={index} className="px-2 py-1 bg-nepal-himalaya text-nepal-blue text-xs font-medium rounded-md">
                                #{tag}
                            </span>
                        ))}
                    </div>

                    <div className="flex items-center gap-2 text-nepal-blue font-semibold group">
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default BlogCard;
