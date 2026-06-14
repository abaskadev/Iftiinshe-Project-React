import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className=" text-white min-h-[80vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-black">
            Learn Technology Skills
            <span className="block text-blue-500">With Iftiinshe Academy</span>
          </h1>

          <p className="mt-6 text-lg text-black">
            Start your journey in web development, programming, and digital
            skills through practical courses and real-world projects.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              to="/contact"
              className="bg-blue-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-300 hover:text-white transition"
            >
              Get Started
            </Link>

            <Link
              to="/about"
              className="border border-black px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition text-black"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
            alt="Students Learning"
            className="rounded-2xl shadow-2xl w-full max-w-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
