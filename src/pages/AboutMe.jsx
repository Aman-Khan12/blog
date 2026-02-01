import React, { useEffect, useState } from 'react'
import './AboutMe.css'

export default function AboutMe() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="about-page min-h-screen py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">Me</span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg">My story, my journey, and what drives me</p>
        </div>

        {/* Hero Section with Image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center mb-16 md:mb-24">
          {/* Avatar */}
          <div className="flex justify-center md:justify-start">
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-3xl blur-2xl opacity-40"></div>
              <div className="relative w-full h-full bg-gradient-to-br from-cyan-400 to-pink-500 rounded-3xl flex items-center justify-center text-9xl font-bold text-white shadow-2xl">
                AK
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-3">Hi, I'm Aman Khan 👋</h2>
              <p className="text-cyan-400 text-lg md:text-xl font-semibold">Full-Stack Developer | Tech Enthusiast | Lifelong Learner</p>
            </div>

            <div className="space-y-3 text-gray-300 text-base md:text-lg">
              <p><span className="text-cyan-400 font-semibold">📍 Location:</span> Lucknow, Uttar Pradesh, India</p>
              <p><span className="text-cyan-400 font-semibold">🎓 Education:</span> Babu Banarasi Das University</p>
              <p><span className="text-cyan-400 font-semibold">✉️ Email:</span> <a href="mailto:amann.khann172@gmail.com" className="hover:text-pink-500 transition-colors">amann.khann172@gmail.com</a></p>
              <p><span className="text-cyan-400 font-semibold">🌍 Country:</span> India</p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a href="mailto:amann.khann172@gmail.com" className="px-6 py-2 bg-gradient-to-r from-cyan-400 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300">
                Get in Touch
              </a>
              <button className="px-6 py-2 border-2 border-cyan-400 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-400/10 transition-all duration-300">
                Download CV
              </button>
            </div>
          </div>
        </div>

        {/* My Story Section */}
        <section className="story-section mb-16 md:mb-24 bg-gradient-to-r from-cyan-400/5 to-pink-500/5 rounded-3xl p-8 md:p-12 border border-cyan-400/20">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            A <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">Heart-Touching Story</span> of My Journey
          </h2>

          <div className="space-y-6 md:space-y-8 text-gray-300 text-base md:text-lg leading-relaxed">
            <p className="first-letter:text-2xl first-letter:font-bold">
              My name is <span className="text-cyan-400 font-semibold">Aman Khan</span>, and I'm a software developer from Lucknow, India. My story isn't one of overnight success or privilege. It's a story of dreams, determination, and the power of never giving up, even when the odds seemed stacked against me.
            </p>

            <p>
              Growing up in Lucknow, I came from a middle-class family where resources were limited, but dreams were unlimited. My parents always believed that education was the greatest investment they could make in my future. They worked tirelessly to provide me with opportunities, and that sacrifice became the fuel for my ambition. When I first learned to code at the age of 15, something inside me clicked—I had found my passion.
            </p>

            <p>
              I remember those early days, sitting in our small room with a second-hand laptop, teaching myself web development through free online resources. There were nights when I questioned if I was good enough, if I could compete with developers from top-tier institutions, if my dreams were too big. But every time I felt like giving up, I thought about my parents' sacrifices and picked myself back up.
            </p>

            <p>
              At <span className="text-pink-500 font-semibold">Babu Banarasi Das University</span>, I didn't just pursue my degree—I pursued excellence. I spent countless hours building projects, contributing to open-source communities, and constantly learning. I made mistakes, I failed many times, but each failure was a lesson. Each failure shaped me into a better developer and, more importantly, a better person.
            </p>

            <p>
              What I've learned through my journey is that your background doesn't define your future. Your postcode doesn't determine your destiny. It's your hunger, your persistence, and your willingness to grow that matters. I've learned that technology is a great equalizer—it doesn't care where you come from; it only cares what you can do.
            </p>

            <p>
              Today, I'm building <span className="text-cyan-400 font-semibold">KhanTech.dev</span> not just as a blog, but as a mission. My mission is to inspire other young developers, especially those from smaller cities, smaller towns, and less privileged backgrounds. I want them to know that their circumstances are not their destiny. Through my tutorials, guides, and stories, I aim to make quality tech education accessible to everyone.
            </p>

            <p>
              Every article I write, every tutorial I create, every line of code I share is an extension of my belief that we can all succeed if we refuse to give up. I want to be the voice that tells you it's possible, the proof that dreams are achievable, no matter where you start from.
            </p>

            <p className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 font-bold text-lg md:text-xl">
              This is my story. And I believe your story can be equally inspiring. Welcome to KhanTech.dev—let's build something amazing together! 🚀
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-16 md:mb-24">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">Skills & Expertise</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div className="skill-card p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300">
              <h3 className="text-2xl font-bold text-cyan-400 mb-4">💻 Frontend</h3>
              <ul className="space-y-2 text-gray-300">
                <li>✓ React & React Hooks</li>
                <li>✓ HTML5 & CSS3</li>
                <li>✓ JavaScript (ES6+)</li>
                <li>✓ Tailwind CSS</li>
                <li>✓ Responsive Design</li>
              </ul>
            </div>

            {/* Backend */}
            <div className="skill-card p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-pink-500/20 hover:border-pink-500/50 transition-all duration-300">
              <h3 className="text-2xl font-bold text-pink-500 mb-4">⚙️ Backend</h3>
              <ul className="space-y-2 text-gray-300">
                <li>✓ Node.js & Express</li>
                <li>✓ Database Design</li>
                <li>✓ MongoDB & SQL</li>
                <li>✓ RESTful APIs</li>
                <li>✓ Authentication</li>
              </ul>
            </div>

            {/* Tools */}
            <div className="skill-card p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300">
              <h3 className="text-2xl font-bold text-cyan-400 mb-4">🛠️ Tools & Others</h3>
              <ul className="space-y-2 text-gray-300">
                <li>✓ Git & GitHub</li>
                <li>✓ Vite & Webpack</li>
                <li>✓ VS Code</li>
                <li>✓ Problem Solving</li>
                <li>✓ Teaching & Mentoring</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section bg-gradient-to-r from-cyan-400/10 to-pink-500/10 rounded-3xl p-8 md:p-12 border border-cyan-400/30">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">Core Values</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="flex gap-4">
              <div className="text-3xl flex-shrink-0">💡</div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-cyan-400 mb-2">Continuous Learning</h3>
                <p className="text-gray-400">Technology evolves constantly, and so do I. I'm committed to staying updated and growing every single day.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl flex-shrink-0">🤝</div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-pink-500 mb-2">Community First</h3>
                <p className="text-gray-400">I believe in the power of community. I share knowledge freely and help others succeed.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl flex-shrink-0">🎯</div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-cyan-400 mb-2">Quality Over Quantity</h3>
                <p className="text-gray-400">I prefer creating meaningful, well-crafted solutions over rushing through countless projects.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl flex-shrink-0">🚀</div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-pink-500 mb-2">Innovation</h3>
                <p className="text-gray-400">I love solving problems in creative ways and building solutions that make a real difference.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
