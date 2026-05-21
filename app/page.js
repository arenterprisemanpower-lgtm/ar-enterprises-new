export default function AREnterprisesWebsite() {
  return (
    <div className="font-sans bg-white text-gray-800">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold text-yellow-400">A.R. Enterprises</h1>
            <p className="text-sm text-gray-300">Electrical & CCTV Solutions</p>
          </div>

          <nav className="hidden md:flex gap-8 text-white font-medium">
            <a href="#home" className="hover:text-yellow-400">Home</a>
            <a href="#about" className="hover:text-yellow-400">About</a>
            <a href="#services" className="hover:text-yellow-400">Services</a>
            <a href="#projects" className="hover:text-yellow-400">Projects</a>
            <a href="#contact" className="hover:text-yellow-400">Contact</a>
          </nav>

          <a
            href="https://wa.me/917743906761"
            target="_blank"
            className="bg-yellow-400 text-black px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
          >
            WhatsApp Us
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center text-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-4xl px-6 text-white">
          <h2 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Professional Electrical & Security Surveillance Solutions
          </h2>

          <p className="text-lg md:text-2xl text-gray-300 mb-8">
            CCTV Installation • Industrial Electrical Work • Security Systems • Maintenance Services
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="bg-yellow-400 text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
            >
              Get Free Quote
            </a>

            <a
              href="tel:7743906761"
              className="border border-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-black transition"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center px-6">
          <img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop"
            alt="Electrical Work"
            className="rounded-3xl shadow-2xl"
          />

          <div>
            <h3 className="text-4xl font-bold mb-6 text-gray-900">About A.R. Enterprises</h3>

            <p className="text-lg leading-8 text-gray-700 mb-6">
              A.R. Enterprises provides professional electrical installation and advanced security surveillance solutions for homes, offices, shops, factories, and industrial units.
            </p>

            <p className="text-lg leading-8 text-gray-700">
              We specialize in CCTV installation, industrial wiring, panel setup, maintenance services, and complete security solutions across Boisar and nearby industrial areas.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-5xl font-bold mb-4">Our Services</h3>
          <p className="text-gray-600 text-lg mb-16">
            Complete Electrical & Security Solutions
          </p>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: 'Electrical Installation',
                desc: 'Industrial wiring, panel installation, office electrical setup and maintenance.',
                icon: '⚡',
              },
              {
                title: 'CCTV Installation',
                desc: 'HD CCTV camera setup, DVR/NVR configuration and remote monitoring systems.',
                icon: '📹',
              },
              {
                title: 'Maintenance Services',
                desc: 'AMC support, troubleshooting, repairs and emergency service support.',
                icon: '🛠️',
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-gray-100 p-10 rounded-3xl shadow-lg hover:-translate-y-3 transition duration-300"
              >
                <div className="text-6xl mb-6">{service.icon}</div>
                <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
                <p className="text-gray-600 leading-7">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center px-6">
          {[
            ['250+', 'Projects Completed'],
            ['400+', 'CCTV Installations'],
            ['180+', 'Happy Clients'],
            ['5+', 'Years Experience'],
          ].map(([num, label], i) => (
            <div key={i}>
              <h4 className="text-5xl font-extrabold text-yellow-400 mb-3">{num}</h4>
              <p className="text-gray-300">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-5xl font-bold mb-4">Recent Projects</h3>
          <p className="text-gray-600 text-lg mb-16">
            Some of our recent installation work
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1498084393753-b411b2d26b34?q=80&w=1200&auto=format&fit=crop',
            ].map((img, i) => (
              <img
                key={i}
                src={img}
                alt="Project"
                className="rounded-3xl shadow-xl hover:scale-105 transition duration-300"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 px-6">
          <div>
            <h3 className="text-5xl font-bold mb-8">Contact Us</h3>

            <div className="space-y-5 text-lg">
              <p><strong>Mobile:</strong> 7743906761 / 8668807995</p>
              <p><strong>Email:</strong> arenterprise.manpower@gmail.com</p>
              <p>
                <strong>Address:</strong> Shop No. 112, Yashoda Shopping Center,
                Navapur Road, Opp. KT Vision, Boisar East, Palghar, Maharashtra – 401501
              </p>
            </div>
          </div>

          <div className="bg-gray-100 p-10 rounded-3xl shadow-xl">
            <h4 className="text-3xl font-bold mb-6">Request a Free Quote</h4>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-4 rounded-xl border"
              />

              <input
                type="text"
                placeholder="Mobile Number"
                className="w-full p-4 rounded-xl border"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-4 rounded-xl border"
              />

              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full p-4 rounded-xl border"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-yellow-400 text-black py-4 rounded-xl font-bold hover:scale-105 transition"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h4 className="text-3xl font-bold text-yellow-400 mb-4">A.R. Enterprises</h4>
          <p className="text-gray-300 mb-6">
            Electrical Installation & Security Surveillance Systems
          </p>

          <p className="text-gray-400">
            © 2026 A.R. Enterprises. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
