const Terms = () => {
  return (
    <section className="max-w-5xl mx-auto px-6 py-14">

      <h1 className="text-4xl font-bold mb-8">
        Terms & Conditions
      </h1>

      <div className="space-y-8 text-gray-600 leading-8">

        <div>
          <h2 className="text-xl font-semibold text-black mb-2">
            Orders
          </h2>

          <p>
            All orders are subject to product availability and confirmation of
            payment details.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-black mb-2">
            Shipping
          </h2>

          <p>
            Delivery timelines may vary depending on your location and product
            availability.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-black mb-2">
            Returns
          </h2>

          <p>
            Customers can request returns within 7 days of delivery, provided
            the product remains unused and in its original condition.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-black mb-2">
            Changes
          </h2>

          <p>
            SHOPPER reserves the right to modify these terms at any time without
            prior notice.
          </p>
        </div>

      </div>

    </section>
  );
};

export default Terms;