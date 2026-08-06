const PrivacyPolicy = () => {
  return (
    <section className="max-w-5xl mx-auto px-6 py-14">

      <h1 className="text-4xl font-bold mb-8">
        Privacy Policy
      </h1>

      <div className="space-y-8 text-gray-600 leading-8">

        <div>
          <h2 className="text-xl font-semibold text-black mb-2">
            Information We Collect
          </h2>

          <p>
            We collect basic customer information such as your name, email,
            phone number, and delivery address to process orders and improve
            your shopping experience.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-black mb-2">
            How We Use Your Data
          </h2>

          <p>
            Your information is used only for order processing, customer
            support, and improving our services. We never sell your personal
            information to third parties.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-black mb-2">
            Security
          </h2>

          <p>
            We take appropriate measures to protect your personal information
            and maintain secure transactions on our platform.
          </p>
        </div>

      </div>

    </section>
  );
};

export default PrivacyPolicy;