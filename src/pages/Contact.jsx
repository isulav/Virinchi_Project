
const Contact = () => {
  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6 md:px-16">
      
      {/* Title Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-slate-800">
          Contact Us
        </h1>
        <p className="text-slate-600 mt-3">
          We would love to hear from you. Fill out the form below.
        </p>
      </div>

      {/* Contact Container */}
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-8 grid md:grid-cols-2 gap-8">
        
        {/* Contact Info */}
        <div>
          <h2 className="text-2xl font-semibold text-blue-600 mb-4">
            Get in Touch
          </h2>

          <p className="text-slate-600 mb-4">
            Feel free to reach out for any queries, support, or project
            collaboration.
          </p>

          <div className="text-slate-700 space-y-3">
            <p><strong>Email:</strong> support@example.com</p>
            <p><strong>Phone:</strong> +977-98XXXXXXXX</p>
            <p><strong>Address:</strong> Kathmandu, Nepal</p>
          </div>
        </div>

        {/* Contact Form */}
        <form className="space-y-4">
          
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            placeholder="Subject"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Send Message
          </button>

        </form>
      </div>
    </div>
  );
};

export default Contact;