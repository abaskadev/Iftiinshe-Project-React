const ContactForm = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6">

        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-800">
            Send Us a Message
          </h2>

          <p className="text-gray-600 mt-3">
            Fill out the form below and we'll get back to you soon.
          </p>
        </div>

        <form className="bg-gray-50 p-8 rounded-2xl shadow-md">
          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Subject
            </label>

            <input
              type="text"
              placeholder="Enter subject"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Message
            </label>

            <textarea
              rows="5"
              placeholder="Write your message..."
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
};

export default ContactForm;