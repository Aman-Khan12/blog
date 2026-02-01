import React, { useState } from 'react'
import './Blog.css'

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const blogPosts = [
    {
      id: 1,
      title: 'Getting Started with React Hooks',
      category: 'react',
      date: 'Jan 15, 2026',
      excerpt: 'Learn how to use React Hooks to manage state and side effects in functional components. A comprehensive guide for beginners.',
      image: '⚛️',
      readTime: '8 min read'
    },
    {
      id: 2,
      title: 'The Art of Clean Code',
      category: 'javascript',
      date: 'Jan 10, 2026',
      excerpt: 'Best practices and principles for writing clean, maintainable, and efficient JavaScript code that scales.',
      image: '✨',
      readTime: '6 min read'
    },
    {
      id: 3,
      title: 'Responsive Design Patterns',
      category: 'css',
      date: 'Jan 5, 2026',
      excerpt: 'Master responsive web design with Tailwind CSS. Create beautiful websites that work on all devices.',
      image: '📱',
      readTime: '10 min read'
    },
    {
      id: 4,
      title: 'State Management with Context API',
      category: 'react',
      date: 'Dec 28, 2025',
      excerpt: 'Deep dive into React Context API and learn how to manage global state without Redux.',
      image: '🔄',
      readTime: '9 min read'
    },
    {
      id: 5,
      title: 'JavaScript Async/Await Mastery',
      category: 'javascript',
      date: 'Dec 20, 2025',
      excerpt: 'Understand async programming in JavaScript. Master promises, async/await, and error handling.',
      image: '⏱️',
      readTime: '7 min read'
    },
    {
      id: 6,
      title: 'CSS Grid vs Flexbox',
      category: 'css',
      date: 'Dec 12, 2025',
      excerpt: 'Compare CSS Grid and Flexbox. Learn when to use each and how to combine them for perfect layouts.',
      image: '📐',
      readTime: '8 min read'
    },
  ]

  const categories = [
    { name: 'all', label: 'All Articles' },
    { name: 'react', label: 'React' },
    { name: 'javascript', label: 'JavaScript' },
    { name: 'css', label: 'CSS' }
  ]

  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory)

  return (
    <div className="blog-page min-h-screen py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">Blog</span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            Thoughts, tutorials, and stories about web development, tech, and my journey as a developer.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 md:gap-4 justify-center mb-12 md:mb-16">
          {categories.map(cat => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 text-sm md:text-base ${
                selectedCategory === cat.name
                  ? 'bg-gradient-to-r from-cyan-400 to-pink-500 text-white shadow-lg shadow-cyan-400/50'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredPosts.map((post, index) => (
            <article 
              key={post.id} 
              className="blog-card group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="h-full bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/20 flex flex-col">
                {/* Image Section */}
                <div className="h-32 md:h-40 bg-gradient-to-br from-cyan-400/10 to-pink-500/10 flex items-center justify-center text-6xl md:text-7xl group-hover:scale-110 transition-transform duration-300">
                  {post.image}
                </div>

                {/* Content Section */}
                <div className="p-6 md:p-8 flex-grow flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs md:text-sm font-semibold text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full">
                      {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
                    </span>
                    <span className="text-xs md:text-sm text-gray-500">{post.readTime}</span>
                  </div>

                  <h2 className="text-lg md:text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {post.title}
                  </h2>

                  <p className="text-gray-400 text-sm md:text-base mb-4 flex-grow line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-700">
                    <span className="text-gray-500 text-xs md:text-sm">{post.date}</span>
                    <span className="text-cyan-400 font-semibold text-sm md:text-base group-hover:translate-x-2 transition-transform">
                      Read More →
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-gray-400">No posts found in this category.</p>
          </div>
        )}
      </div>
    </div>
  )
}
