import React from 'react'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer border-t border-cyan-400/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-4">
              <span className="text-cyan-400">Khan</span>
              <span className="text-white">Tech</span>
              <span className="text-pink-500">.dev</span>
            </h3>
            <p className="text-gray-400 text-sm md:text-base">
              A tech blog sharing knowledge, experiences, and insights about web development and technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-cyan-400 font-semibold mb-4">Quick Links</h4>
            <ul className="text-gray-400 text-sm md:text-base space-y-2">
              <li><a href="/" className="hover:text-cyan-400 transition-colors">Home</a></li>
              <li><a href="/blog" className="hover:text-cyan-400 transition-colors">Blog</a></li>
              <li><a href="/about" className="hover:text-cyan-400 transition-colors">About Me</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-cyan-400 font-semibold mb-4">Get in Touch</h4>
            <a href="mailto:amann.khann172@gmail.com" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm md:text-base">
              ✉️ amann.khann172@gmail.com
            </a>
            <p className="text-gray-400 text-sm md:text-base mt-2">📍 Lucknow, Uttar Pradesh, India</p>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-cyan-400/10 pt-8 text-center text-gray-400">
          <p className="text-sm md:text-base mb-4">Follow & Connect</p>
          <div className="flex justify-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-cyan-400/10 hover:bg-cyan-400/20 flex items-center justify-center transition-colors">
              <span className="text-cyan-400">f</span>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-cyan-400/10 hover:bg-cyan-400/20 flex items-center justify-center transition-colors">
              <span className="text-cyan-400">t</span>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-cyan-400/10 hover:bg-cyan-400/20 flex items-center justify-center transition-colors">
              <span className="text-cyan-400">in</span>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-cyan-400/10 hover:bg-cyan-400/20 flex items-center justify-center transition-colors">
              <span className="text-cyan-400">gh</span>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-cyan-400/10 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-xs md:text-sm">
            © {currentYear} KhanTech.dev. All rights reserved. | Crafted with ❤️ by Aman Khan
          </p>
        </div>
      </div>
    </footer>
  )
}
