const MissionVision = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">
            Mission & Vision
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-bold text-blue-600 mb-4">
              Our Mission
            </h3>

            <p className="text-gray-600">
              To provide accessible and practical technology
              education that equips students with the skills
              needed for success in the modern world.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-bold text-blue-600 mb-4">
              Our Vision
            </h3>

            <p className="text-gray-600">
              To become a leading technology learning platform
              that inspires innovation and empowers future
              generations through education.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default MissionVision;