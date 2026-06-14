const PopularCourses = () => {
  const courses = [
    {
      title: "HTML & CSS",
      description: "Learn how to build beautiful and responsive websites.",
      level: "Beginner",
    },
    {
      title: "JavaScript",
      description:
        "Master the language of the web and create interactive apps.",
      level: "Intermediate",
    },
    {
      title: "React JS",
      description: "Build modern and dynamic user interfaces with React.",
      level: "Advanced",
    },
    {
      title: "Python Programming",
      description: "Learn programming fundamentals and automation with Python.",
      level: "Beginner",
    },
    {
      title: "Database Systems",
      description: "Understand SQL, database design, and data management.",
      level: "Intermediate",
    },
    {
      title: "UI/UX Design",
      description: "Create attractive and user-friendly digital experiences.",
      level: "Beginner",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-800">Popular Courses</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Explore our most popular technology courses and start building
            valuable skills for your future career.
          </p>
        </div>

        {/* Course Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
            >
              <div className="h-2 bg-blue-600"></div>

              <div className="p-6">
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                  {course.level}
                </span>

                <h3 className="text-2xl font-semibold mt-4 mb-3">
                  {course.title}
                </h3>

                <p className="text-gray-600 mb-5">{course.description}</p>

                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularCourses;
