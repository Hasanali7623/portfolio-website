import React from "react";

const Skills = () => {
  const skills = [
    { name: "Java", icon: "☕", color: "from-red-500 to-orange-500" },
    { name: "Spring Boot", icon: "🍃", color: "from-green-500 to-emerald-500" },
    { name: "React", icon: "⚛️", color: "from-blue-500 to-cyan-500" },
    { name: "Node.js", icon: "🟢", color: "from-green-600 to-lime-600" },
    { name: "JavaScript", icon: "📜", color: "from-yellow-500 to-orange-500" },
    { name: "HTML", icon: "🌐", color: "from-orange-500 to-red-500" },
    { name: "CSS", icon: "🎨", color: "from-blue-500 to-purple-500" },
    { name: "Bootstrap", icon: "🅱️", color: "from-purple-500 to-pink-500" },
    { name: "MySQL", icon: "🐬", color: "from-blue-600 to-cyan-600" },
    { name: "MongoDB", icon: "🍃", color: "from-green-600 to-teal-600" },
    { name: "Postman", icon: "📮", color: "from-orange-500 to-red-500" },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            ⚙️ Skills
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Technologies and tools I work with to build amazing applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 text-center border border-gray-100 hover:scale-110 hover:-rotate-2 animate-fade-in cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`bg-gradient-to-br ${skill.color} w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-125 transition-transform duration-300 shadow-md`}
              >
                <span className="text-3xl">{skill.icon}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
