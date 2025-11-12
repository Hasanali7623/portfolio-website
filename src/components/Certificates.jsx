import React from "react";

const Certificates = () => {
  const certificates = [
    {
      id: 1,
      title: "Data Structures & Algorithms Certificate",
      issuer: "Professional Certification",
      icon: "🏅",
      link: "https://drive.google.com/file/d/1OhScaa8mGbY91ea4t1JuWzQzXq2Ro4rp/view?usp=drivesdk",
      color: "from-yellow-400 to-orange-500",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-blue-50 via-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            🏅 Certificates
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional certifications showcasing my expertise
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <div
              key={cert.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:scale-105 animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Certificate Badge */}
              <div
                className={`bg-gradient-to-br ${cert.color} p-8 text-center`}
              >
                <span className="text-7xl animate-float">{cert.icon}</span>
              </div>

              {/* Certificate Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-gray-600 mb-4">{cert.issuer}</p>

                {/* View Certificate Button */}
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <span>View Certificate</span>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
