const ContactInfo = () => {
  const contacts = [
    {
      icon: "📍",
      title: "Address",
      value: "Mogadishu, Somalia",
    },
    {
      icon: "📧",
      title: "Email",
      value: "info@iftiinsheacademy.com",
    },
    {
      icon: "📞",
      title: "+252 61 1234567",
      value: "Call Us Anytime",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {contacts.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md text-center hover:shadow-xl transition"
            >
              <div className="text-5xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-2">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;