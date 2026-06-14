const OurStory = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Our Story"
            className="rounded-2xl shadow-lg"
          />
        </div>

        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Story</h2>

          <p className="text-gray-600 leading-8">
            Iftiinshe Academy was founded with the goal of helping students gain
            practical technology skills. We believe that education should be
            accessible, engaging, and focused on real-world applications.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            Through our courses and projects, students develop the confidence
            and experience needed to succeed in the digital world.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
