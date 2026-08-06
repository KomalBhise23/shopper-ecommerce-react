import exclusive_image from "../Assets/exclusive_image.png";

const Offers = () => {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto overflow-hidden rounded-[32px] bg-gradient-to-r from-rose-50 via-white to-white border border-gray-100 shadow-lg shadow-gray-100">

        <div className="grid lg:grid-cols-2 items-center">

          {/* Left Content */}
          <div className="px-8 md:px-14 lg:px-20 py-12">

            <span className="inline-block px-4 py-2 rounded-full bg-white text-rose-600 text-xs font-semibold uppercase tracking-wider shadow-sm">
              Limited Time Offer
            </span>

            <h2 className="mt-6 text-5xl lg:text-5xl font-extrabold leading-tight text-gray-900">
              Exclusive
              <span className="block ">
                Offers For You
              </span>
            </h2>

            <p className="mt-5 text-gray-500 text-lg max-w-md leading-relaxed">
              Get up to 30% off on selected products and enjoy free shipping
              on your first order.
            </p>

            
              <button className="mt-8 px-5 py-2 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white font-medium shadow-md hover:shadow-lg hover:scale-105 transition duration-300">
              Shop Now →
            </button>

          </div>

          {/* Right Image */}
          <div className="relative flex justify-center lg:justify-end">

            {/* Background Glow */}
            <div className="absolute w-80 h-80 bg-rose-200 rounded-full blur-3xl opacity-30"></div>

            <img
              src={exclusive_image}
              alt="Exclusive Offer"
              className="relative max-h-[500px] object-contain z-10"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Offers;