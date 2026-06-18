

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-slate-100">

      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">About Store Front</h1>
          <p className="text-lg max-w-3xl mx-auto">
            Your trusted online destination for quality products, affordable
            prices, and exceptional customer service.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>
            <img
              src="https://img.magnific.com/free-vector/bird-colorful-gradient-design-vector_343694-2506.jpg?semt=ais_hybrid&w=740&q=80"
              alt="Store Front"
              className="rounded-xl shadow-lg"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-4 text-blue-600">
              Who We Are
            </h2>

            <p className="text-gray-700 mb-4 leading-relaxed">
              Store Front is a modern e-commerce platform dedicated to bringing
              customers the best shopping experience. We offer a wide variety of
              products, secure payment options, and fast delivery services.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Our mission is to connect customers with quality products while
              ensuring affordability, reliability, and customer satisfaction.
            </p>
          </div>

        </div>
      </section>

      {/* Mission Vision */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-blue-50 p-8 rounded-xl shadow">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-700">
                To provide customers with high-quality products and an enjoyable
                online shopping experience through innovation and trust.
              </p>
            </div>

            <div className="bg-blue-50 p-8 rounded-xl shadow">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-700">
                To become one of the most trusted and customer-focused online
                marketplaces globally.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center text-blue-600 mb-10">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">
              Quality Products
            </h3>
            <p className="text-gray-600">
              Carefully selected products from trusted suppliers.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">
              Secure Shopping
            </h3>
            <p className="text-gray-600">
              Safe payments and protected customer information.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">
              Fast Delivery
            </h3>
            <p className="text-gray-600">
              Reliable and efficient delivery services.
            </p>
          </div>

        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-blue-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Join Our Growing Community
        </h2>
        <p className="mb-6">
          Thousands of customers trust Store Front for their shopping needs.
        </p>

        <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
          Shop Now
        </button>
      </section>

    </div>
  );
};

export default AboutUs;