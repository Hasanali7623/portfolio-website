import React from "react";

const Home = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-20 pb-16 bg-gradient-to-br from-white via-blue-50 to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-4xl mx-auto text-center">
        {/* Animated Hero Content */}
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-4 animate-slide-up">
            Hasanali
          </h1>
          <h2
            className="text-2xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-6 animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            Java Full Stack Developer
          </h2>
          <p
            className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            Enthusiastic and detail-oriented developer skilled in Java, Spring
            Boot, and React. Passionate about building responsive and scalable
            web applications.
          </p>
        </div>

        {/* Animated Buttons */}
        <div
          className="flex flex-wrap justify-center gap-4 animate-fade-in"
          style={{ animationDelay: "0.6s" }}
        >
          <a
            href="https://drive.google.com/file/d/1UuxfS-k6ttsA62AAF15N6PmT8y5uI5Uh/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-float"
          >
            📄 View Resume
          </a>
          <a
            href="https://www.linkedin.com/in/hasan-ali-9885aa33b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl shadow-lg border-2 border-blue-600 hover:bg-blue-50 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-float"
            style={{ animationDelay: "0.2s" }}
          >
            💼 LinkedIn
          </a>
          <a
            href="https://github.com/Hasanali7623"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-gray-900 text-white font-semibold rounded-xl shadow-lg hover:bg-gray-800 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-float"
            style={{ animationDelay: "0.4s" }}
          >
            🐙 GitHub
          </a>
        </div>

        {/* Decorative Elements */}
        <div
          className="mt-16 flex justify-center gap-4 animate-fade-in"
          style={{ animationDelay: "0.8s" }}
        >
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce"></div>
          <div
            className="w-3 h-3 bg-blue-400 rounded-full animate-bounce"
            style={{ animationDelay: "0.1s" }}
          ></div>
          <div
            className="w-3 h-3 bg-blue-300 rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></div>
        </div>
      </div>
    </section>
  );
};

export default Home;
