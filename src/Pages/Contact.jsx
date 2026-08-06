const Contact = () => {
  return (
    <section className="max-w-5xl mx-auto px-6 py-14">

      <h1 className="text-4xl font-bold text-center">
        Contact Us
      </h1>

      <p className="text-center text-gray-500 mt-4">
        We'd love to hear from you. Feel free to reach out anytime.
      </p>

      <div className="grid md:grid-cols-2 gap-10 mt-12">

        <div className="space-y-5">

          <div>
            <h3 className="font-semibold">Address</h3>
            <p className="text-gray-600">
              123 Fashion Street<br />
              Pune, Maharashtra<br />
              India
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Email</h3>
            <p className="text-gray-600">
              support@shopper.com
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Phone</h3>
            <p className="text-gray-600">
              +91 9876543210
            </p>
          </div>

        </div>

        <form className="space-y-5">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-xl p-3"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded-xl p-3"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full border rounded-xl p-3"
          />

          <button
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold"
          >
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
};

export default Contact;