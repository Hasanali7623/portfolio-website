import React from "react";

const Contact = () => {
  const contactInfo = [
    {
      id: 1,
      icon: "📧",
      label: "Email",
      value: "hasanaliaglodiya40@gmail.com",
      link: "mailto:hasanaliaglodiya40@gmail.com",
      color: "from-red-500 to-pink-500",
    },
    {
      id: 2,
      icon: "📱",
      label: "Phone",
      value: "+91 7623846704",
      link: "tel:+917623846704",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: 3,
      icon: "📍",
      label: "Location",
      value: "Bengaluru, Karnataka",
      link: null,
      color: "from-blue-500 to-cyan-500",
    },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: "💼",
      url: "https://www.linkedin.com/in/hasan-ali-9885aa33b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      color: "from-blue-600 to-blue-700",
    },
    {
      name: "GitHub",
      icon: "🐙",
      url: "https://github.com/Hasanali7623",
      color: "from-gray-800 to-gray-900",
    },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            📞 Contact Me
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Let's connect! Feel free to reach out for collaborations or just a
            friendly chat
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <div
              key={info.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-gray-100 hover:scale-105 animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div
                className={`bg-gradient-to-br ${info.color} w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md`}
              >
                <span className="text-3xl">{info.icon}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {info.label}
              </h3>
              {info.link ? (
                <a
                  href={info.link}
                  className="text-blue-600 hover:text-blue-700 font-medium break-all"
                >
                  {info.value}
                </a>
              ) : (
                <p className="text-gray-700 font-medium">{info.value}</p>
              )}
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div
          className="text-center animate-fade-in"
          style={{ animationDelay: "0.6s" }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Connect with me
          </h3>
          <div className="flex justify-center gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group bg-gradient-to-br ${social.color} text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 font-semibold flex items-center gap-3 hover:scale-110 animate-float`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <span className="text-2xl">{social.icon}</span>
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
