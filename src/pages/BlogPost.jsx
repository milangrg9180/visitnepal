import { useParams, Link, useNavigate } from 'react-router-dom';
import { getPostById, blogPosts } from '../data/posts';
import { Calendar, Clock, User, ArrowLeft, ArrowRight, Tag } from 'lucide-react';
import { useEffect, useState } from 'react';

const BlogPost = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);

    useEffect(() => {
        const foundPost = getPostById(id);
        if (foundPost) {
            setPost(foundPost);
            window.scrollTo(0, 0);
        } else {
            navigate('/blog');
        }
    }, [id, navigate]);

    if (!post) {
        return (
            <div className="min-h-screen pt-24 pb-20 px-4 flex items-center justify-center">
                <div className="glass-white p-8 rounded-2xl">
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    const currentIndex = blogPosts.findIndex(p => p.id === post.id);
    const previousPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
    const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

    return (
        <div className="min-h-screen pt-24 pb-20 px-4">
            <div className="max-w-4xl mx-auto">
                <Link to="/blog" className="inline-flex items-center gap-2 text-white hover:text-nepal-crimson transition-colors mb-8 group">
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-semibold">Back to All Stories</span>
                </Link>

                <article className="glass-white rounded-2xl overflow-hidden animate-slide-up">
                    <div className="relative h-64 sm:h-96">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-6 left-6">
                            <span className="px-4 py-2 bg-nepal-blue text-white font-semibold rounded-full">{post.category}</span>
                        </div>
                    </div>

                    <div className="p-6 sm:p-10">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-800 mb-6 leading-tight">{post.title}</h1>

                        <div className="flex flex-wrap items-center gap-4 pb-6 mb-6 border-b border-gray-200">
                            <div className="flex items-center gap-2 text-gray-600">
                                <User className="w-5 h-5" />
                                <span className="font-medium">{post.author}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Calendar className="w-5 h-5" />
                                <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Clock className="w-5 h-5" />
                                <span>{post.readTime}</span>
                            </div>
                        </div>

                        <p className="text-xl text-gray-700 mb-8 font-medium leading-relaxed">{post.excerpt}</p>

                        <div className="prose prose-lg max-w-none mb-8" dangerouslySetInnerHTML={{ __html: post.content }} style={{ color: '#374151', lineHeight: '1.8' }} />

                        <div className="flex items-start gap-3 pt-6 border-t border-gray-200">
                            <Tag className="w-5 h-5 text-gray-500 mt-1" />
                            <div className="flex flex-wrap gap-2">
                                {post.tags.map((tag, index) => (
                                    <span key={index} className="px-3 py-1 bg-nepal-himalaya text-nepal-blue font-medium rounded-full text-sm">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </article>

                <div className="grid md:grid-cols-2 gap-6 mt-12">
                    {previousPost && (
                        <Link to={`/blog/${previousPost.id}`} className="glass-white p-6 rounded-2xl card-hover group">
                            <div className="flex items-center gap-2 text-nepal-blue mb-2">
                                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                                <span className="font-semibold">Previous Story</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-800 line-clamp-2">{previousPost.title}</h3>
                        </Link>
                    )}

                    {nextPost && (
                        <Link to={`/blog/${nextPost.id}`} className="glass-white p-6 rounded-2xl card-hover group md:text-right">
                            <div className="flex items-center justify-end gap-2 text-nepal-blue mb-2">
                                <span className="font-semibold">Next Story</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-800 line-clamp-2">{nextPost.title}</h3>
                        </Link>
                    )}
                </div>

                <div className="glass p-8 rounded-2xl text-center mt-12 text-white">
                    <h3 className="text-2xl font-display font-bold mb-4">Ready to Explore More?</h3>
                    <p className="mb-6 text-white/90">Discover more inspiring stories and travel guides from Nepal</p>
                    <Link to="/blog" className="inline-block px-8 py-3 bg-white text-nepal-blue rounded-full font-bold btn-glow hover:shadow-xl transition-all">
                        View All Stories
                    </Link>
                </div>
            </div>

            <style jsx>{`
        .prose h2 { font-size: 1.875rem; font-weight: 700; color: #1f2937; margin-top: 2rem; margin-bottom: 1rem; font-family: 'Playfair Display', serif; }
        .prose h3 { font-size: 1.5rem; font-weight: 700; color: #374151; margin-top: 1.5rem; margin-bottom: 0.75rem; }
        .prose p { margin-bottom: 1.25rem; color: #4b5563; }
        .prose ul { list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.25rem; }
        .prose li { margin-bottom: 0.5rem; color: #4b5563; }
        .prose strong { color: #1f2937; font-weight: 600; }
      `}</style>
        </div>
    );
};

export default BlogPost;
