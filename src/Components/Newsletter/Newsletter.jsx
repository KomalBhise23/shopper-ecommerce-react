const Newsletter = () => {
  return (
    <section className="bg-slate-50 px-6 md:px-12 lg:px-20 py-24">

      <div className="max-w-6xl mx-auto rounded-[32px] border border-gray-100 bg-gradient-to-b from-rose-50 via-white to-white p-10 md:p-16 shadow-lg shadow-gray-100">

        <div className="text-center">
          <h2 className="mt-2 text-4xl md:text-4xl font-bold text-gray-900">
            Get Exclusive Offers  On Your Email
            
          </h2>

          <p className="mt-5 text-lg text-gray-500 max-w-2xl mx-auto">
            Subscribe to our newsletter and stay updated.
          </p>

        </div>

    

        {/* Form */}
        <div className="max-w-3xl mx-auto mt-12">

          <div className="flex flex-col md:flex-row gap-4">

           <input
      type="email"
      placeholder="Enter email address"
      className="
        flex-1
        px-6
        py-4
        rounded-full
        border
        border-gray-300
        bg-white
        text-gray-700
        placeholder:text-gray-400
        focus:outline-none
        focus:ring-2
        focus:ring-gray-300
      "
    />

        <button
      className="
        px-10
        py-4
        rounded-full
       bg-gradient-to-r
from-red-500
to-pink-500
text-white
       font-medium shadow-md
       hover:shadow-md   hover:scale-105 transition duration-300
      "
    >
      Subscribe
    </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Newsletter;