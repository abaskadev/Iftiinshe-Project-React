import {
  FaLaptopCode,
  FaProjectDiagram,
  FaChalkboardTeacher,
  FaCertificate,
} from "react-icons/fa";

const Features = () => {
  const features = [
    {
      icon: <FaLaptopCode />,
      title: "Web Development",
      description:
        "Learn HTML, CSS, JavaScript, React, and modern web technologies.",
    },
    {
      icon: <FaProjectDiagram />,
      title: "Real Projects",
      description:
        "Build practical projects that strengthen your portfolio and skills.",
    },
    {
      icon: <FaChalkboardTeacher />,
      title: "Expert Guidance",
      description:
        "Get support and mentorship throughout your learning journey.",
    },
    {
      icon: <FaCertificate />,
      title: "Certification",
      description:
        "Receive certificates after completing courses and projects.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-800">
            Why Choose Iftiinshe Academy?
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We provide practical technology education designed to help
            students develop real-world skills and achieve their goals.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center"
            >
              <div className="text-5xl text-blue-600 mb-5 flex justify-center">
                {feature.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;