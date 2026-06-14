const Testimonials = () => {
  const testimonials = [
    {
      name: "Ahmed Ali",
      role: "Web Development Student",
      message:
        "Iftiinshe Academy helped me learn HTML, CSS, and React. The lessons were practical and easy to follow.",
    },
    {
      name: "Amina Hassan",
      role: "Frontend Developer",
      message:
        "The projects and exercises improved my skills and confidence. I highly recommend this academy.",
    },
    {
      name: "Mohamed Nur",
      role: "Programming Student",
      message:
        "I learned modern web development and built several projects for my portfolio.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-800">
            What Our Students Say
          </h2>
          <p className="text-gray-600 mt-4">
            Hear from students who have learned and grown with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <div className="text-yellow-500 text-2xl mb-4">⭐⭐⭐⭐⭐</div>

              <p className="text-gray-600 italic mb-6">"{item.message}"</p>

              <div>
                <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                <p className="text-gray-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
