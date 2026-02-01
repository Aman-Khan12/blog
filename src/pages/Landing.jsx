import React from 'react'
import { Link } from 'react-router-dom'
import './Landing.css'

export default function Landing() {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Left Content */}
          <div className="slide-in-left space-y-6 md:space-y-8">
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight">
                Hey, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">Aman Khan</span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-2">
                Full-Stack Developer & Tech Enthusiast
              </p>
            </div>
            <p className="text-base sm:text-lg text-gray-400 leading-relaxed">
              Welcome to <span className="text-cyan-400 font-semibold">KhanTech.dev</span> - where I share my journey through web development, coding tutorials, tech insights, and personal growth stories. Let's learn together!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/blog" className="btn-primary px-8 py-3 bg-gradient-to-r from-cyan-400 to-cyan-500 text-black font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 text-center">
                Read My Blog
              </Link>
              <Link to="/about" className="btn-secondary px-8 py-3 border-2 border-pink-500 text-pink-500 font-bold rounded-lg hover:bg-pink-500/10 transition-all duration-300 text-center">
                Learn About Me
              </Link>
            </div>
          </div>

          {/* Right Image/Animation */}
          <div className="slide-in-right flex items-center justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <div className="absolute inset-8 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-3xl flex items-center justify-center text-6xl md:text-8xl font-bold text-white shadow-2xl">
                AK
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-cyan-400/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16">
            What You'll Find Here
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Card 1 */}
            <div className="feature-card p-6 md:p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/20">
              <div className="text-4xl mb-4">💻</div>
              <h3 className="text-xl md:text-2xl font-bold text-cyan-400 mb-3">Web Development</h3>
              <p className="text-gray-400 text-sm md:text-base">Latest trends in React, JavaScript, and modern web technologies that power the internet.</p>
            </div>

            {/* Card 2 */}
            <div className="feature-card p-6 md:p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-pink-500/20 hover:border-pink-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/20">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl md:text-2xl font-bold text-pink-500 mb-3">Tutorials & Guides</h3>
              <p className="text-gray-400 text-sm md:text-base">Step-by-step guides and tutorials to help you master new technologies and improve your skills.</p>
            </div>

            {/* Card 3 */}
            <div className="feature-card p-6 md:p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/20 sm:col-span-2 lg:col-span-1">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl md:text-2xl font-bold text-cyan-400 mb-3">Career Journey</h3>
              <p className="text-gray-400 text-sm md:text-base">Real stories about my journey, mistakes learned, wins celebrated, and insights shared with you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-cyan-400/10 to-pink-500/10 rounded-2xl p-8 md:p-12 border border-cyan-400/30 text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-gray-300 text-base md:text-lg mb-8">
            Explore my latest articles, tutorials, and insights. Subscribe to stay updated with new content!
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-pink-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300">
            Subscribe to Newsletter
          </button>
        </div>
      </section>
    </div>
  )
}
