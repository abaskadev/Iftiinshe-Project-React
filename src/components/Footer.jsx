import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold text-blue-400 mb-4">
              Iftiinshe Academy
            </h2>

            <p className="text-gray-400">
              Empowering students with practical technology skills, programming
              knowledge, and real-world projects.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>

            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="text-gray-400 hover:text-white">
                  About
                </Link>
              </li>

              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Courses</h3>

            <ul className="space-y-2 text-gray-400">
              <li>HTML & CSS</li>
              <li>JavaScript</li>
              <li>React JS</li>
              <li>Python</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Info</h3>

            <ul className="space-y-2 text-gray-400">
              <li>📍 Mogadishu, Somalia</li>
              <li>📧 info@iftiinshe.com</li>
              <li>📞 +252 61 1234567</li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500">
          <p>
            © {new Date().getFullYear()} Iftiinshe Academy. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
