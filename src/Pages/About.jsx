const About = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-14">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">About SHOPPER</h1>
        <p className="mt-4 text-gray-500 max-w-3xl mx-auto">
          SHOPPER is a modern fashion destination offering premium clothing for
          men, women, and kids. We believe shopping should be simple, enjoyable,
          and accessible from anywhere.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-3">Our Mission</h2>
          <p className="text-gray-600 leading-7">
            To deliver high-quality fashion products with affordable pricing,
            exceptional customer service, and a seamless online shopping
            experience.
          </p>
        </div>

        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-3">Why Choose Us?</h2>
          <ul className="text-gray-600 space-y-2">
            <li>✔ Premium Quality Products</li>
            <li>✔ Secure Payments</li>
            <li>✔ Fast Delivery</li>
            <li>✔ Easy Returns</li>
          </ul>
        </div>

        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-3">Our Vision</h2>
          <p className="text-gray-600 leading-7">
            To become one of the most trusted online fashion brands by combining
            innovation, quality, and customer satisfaction.
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;