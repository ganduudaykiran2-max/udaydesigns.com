import React from "react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 shadow-md bg-white">
        <h1 className="text-2xl font-bold">Uday Kiran</h1>
        <ul className="flex space-x-6 font-medium">
          <li><a href="#about">About</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="h-[80vh] flex flex-col justify-center items-center text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">Hi, I’m Uday 👋</h2>
        <p className="text-lg md:text-2xl max-w-xl">
          A passionate <span className="font-semibold">Graphic Designer</span> creating posters, logos, and brand identities.
        </p>
      </section>

      {/* About */}
      <section id="about" className="py-16 px-6 md:px-20 bg-white">
        <h3 className="text-3xl font-bold mb-6">About Me</h3>
        <p className="max-w-2xl text-lg">
          Hello! I’m <strong>Uday Kiran</strong>, a passionate graphic designer specializing in photo editing, branding, social media graphics, video editing, and web design. With <strong>2 years</strong> of experience, I help businesses and individuals create visually stunning and impactful designs that elevate their brands.
        </p>

        <h4 className="text-2xl font-semibold mt-8 mb-4">Skills &amp; Expertise</h4>
        <ul className="list-disc list-inside max-w-2xl space-y-2 text-lg">
          <li>Posters, Logo &amp; Branding Design</li>
          <li>UI/UX Design</li>
          <li>Social Media Graphics</li>
          <li>Print &amp; Digital Marketing Materials</li>
          <li>Motion Graphics &amp; Animation</li>
          <li>Adobe Creative Suite (Photoshop, Illustrator, InDesign, After Effects)</li>
        </ul>

        <h4 className="text-2xl font-semibold mt-8 mb-4">Portfolio Showcase</h4>
        <p className="max-w-2xl text-lg mb-4">Here are some of my best works:</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 border rounded-lg p-6 h-40 flex flex-col justify-center"> 
            <h5 className="font-semibold">Logo &amp; Branding</h5>
            <p className="text-sm">[Insert images or links to your logo and branding projects]</p>
          </div>
          <div className="bg-gray-50 border rounded-lg p-6 h-40 flex flex-col justify-center">
            <h5 className="font-semibold">Web &amp; UI/UX Design</h5>
            <p className="text-sm">[Insert images or links to your website and UI designs]</p>
          </div>
          <div className="bg-gray-50 border rounded-lg p-6 h-40 flex flex-col justify-center">
            <h5 className="font-semibold">Social Media &amp; Marketing Graphics</h5>
            <p className="text-sm">[Insert examples of social media posts, ads, or banners]</p>
          </div>
        </div>

        <h4 className="text-2xl font-semibold mt-8 mb-4">Testimonials</h4>
        <div className="space-y-4 max-w-2xl">
          <blockquote className="bg-gray-50 border-l-4 border-blue-500 p-4 italic">“Uday transformed our brand with a sleek and modern logo. Highly recommended!” – Client Name</blockquote>
          <blockquote className="bg-gray-50 border-l-4 border-blue-500 p-4 italic">“The social media designs were exactly what we needed to boost engagement!” – Client Name</blockquote>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="py-16 px-6 md:px-20 bg-gray-100">
        <h3 className="text-3xl font-bold mb-6">My Work</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="bg-white shadow rounded-xl h-60 flex items-center justify-center">Poster 1</div>
          <div className="bg-white shadow rounded-xl h-60 flex items-center justify-center">Logo 1</div>
          <div className="bg-white shadow rounded-xl h-60 flex items-center justify-center">Branding 1</div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 px-6 md:px-20 bg-white">
        <h3 className="text-3xl font-bold mb-6">Services</h3>
        <ul className="space-y-4 text-lg">
          <li>✅ Logo Design</li>
          <li>✅ Poster / Social Media Design</li>
          <li>✅ Branding &amp; Identity</li>
        </ul>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 px-6 md:px-20 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">Contact</h3>
        <p className="mb-4">Let’s work together! Reach me at:</p>
        <a href="mailto:ganduudaykiran2@gmail.com" className="text-xl font-semibold text-blue-600">ganduudaykiran2@gmail.com</a>
        <div className="mt-6 flex justify-center space-x-6">
          <a href="#">Instagram</a>
          <a href="#">Behance</a>
          <a href="#">Dribbble</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-white shadow-inner mt-10">
        <p>© 2025 Uday Kiran. All rights reserved.</p>
      </footer>
    </div>
  );
}
