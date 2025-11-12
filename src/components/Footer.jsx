import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 text-white py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              Hasanali
            </h3>
            <p className="text-gray-300 text-sm">Java Full Stack Developer</p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="#home"
              className="text-gray-300 hover:text-blue-400 transition-colors font-medium"
            >
              Home
            </a>
            <a
              href="#projects"
              className="text-gray-300 hover:text-blue-400 transition-colors font-medium"
            >
              Projects
            </a>
            <a
              href="#education"
              className="text-gray-300 hover:text-blue-400 transition-colors font-medium"
            >
              Education
            </a>
            <a
              href="#skills"
              className="text-gray-300 hover:text-blue-400 transition-colors font-medium"
            >
              Skills
            </a>
            <a
              href="#contact"
              className="text-gray-300 hover:text-blue-400 transition-colors font-medium"
            >
              Contact
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a
              href="https://www.linkedin.com/in/hasan-ali-9885aa33b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 hover:scale-110 transition-all shadow-lg"
              aria-label="LinkedIn"
            >
              💼
            </a>
            <a
              href="https://github.com/Hasanali7623"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 hover:scale-110 transition-all shadow-lg"
              aria-label="GitHub"
            >
              🐙
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-6"></div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Hasanali – All Rights Reserved
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Built with ❤️ using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
