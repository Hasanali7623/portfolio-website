import React from "react";

const Education = () => {
  const education = [
    {
      id: 1,
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Sankalchand Patel University",
      period: "2021 - 2024",
      cgpa: "7.86",
      icon: "🎓",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      degree: "Master of Computer Applications (MCA)",
      institution: "Reva University",
      period: "2024 - 2026",
      cgpa: "Pursuing",
      icon: "📚",
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-blue-50 via-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            🎓 Education
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My academic journey in computer applications and technology
          </p>
        </div>

        {/* Education Timeline */}
        <div className="space-y-8">
          {education.map((edu, index) => (
            <div
              key={edu.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:scale-105 animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="md:flex">
                {/* Icon Section */}
                <div
                  className={`bg-gradient-to-br ${edu.color} md:w-48 p-8 flex items-center justify-center`}
                >
                  <span className="text-7xl">{edu.icon}</span>
                </div>

                {/* Content Section */}
                <div className="flex-1 p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 md:mb-0 group-hover:text-blue-600 transition-colors">
                      {edu.degree}
                    </h3>
                    <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-semibold text-sm">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xl text-gray-700 mb-2 font-medium">
                    {edu.institution}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-bold">
                      {edu.cgpa === "Pursuing"
                        ? "📖 Pursuing"
                        : `CGPA: ${edu.cgpa}`}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
