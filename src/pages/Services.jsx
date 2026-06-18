
const Services = () => {
  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6 md:px-16">
      {/* Title Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-800">
          Our Services
        </h1>
        <p className="text-slate-600 mt-3">
          We provide high-quality solutions to help you grow your business
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid gap-8 md:grid-cols-3">
        
        {/* Service Card 1 */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">
            Web Development
          </h2>
          <p className="text-slate-600">
            We build responsive and modern websites using React, Tailwind, and
            latest web technologies.
          </p>
        </div>

        {/* Service Card 2 */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">
            UI/UX Design
          </h2>
          <p className="text-slate-600">
            Clean and user-friendly interface designs that improve user
            experience and engagement.
          </p>
        </div>

        {/* Service Card 3 */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">
            Mobile App Development
          </h2>
          <p className="text-slate-600">
            We create cross-platform mobile apps with smooth performance and
            modern UI.
          </p>
        </div>

        {/* Service Card 4 */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">
            SEO Optimization
          </h2>
          <p className="text-slate-600">
            Improve your website ranking and visibility on search engines.
          </p>
        </div>

        {/* Service Card 5 */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">
            Backend Development
          </h2>
          <p className="text-slate-600">
            Secure and scalable backend systems using Node.js, Java, and APIs.
          </p>
        </div>

        {/* Service Card 6 */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h2 className="text-xl font-semibold text-blue-600 mb-2">
            Maintenance & Support
          </h2>
          <p className="text-slate-600">
            Ongoing support and updates to keep your system running smoothly.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Services;