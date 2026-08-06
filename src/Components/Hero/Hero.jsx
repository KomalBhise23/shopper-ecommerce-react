
import heroImage from "../Assets/hero_image.png";

const Hero = () => {
 
  return (
    <section className="bg-gradient-to-br from-white via-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-4 lg:px-10">
        <div className="grid lg:grid-cols-2 py-8   lg:py-8 items-center">
          {/* hero-left */}
          <div className="space-y-4">
            <p className="inline-block px-4 py-2 bg-red-100 text-red-500 rounded-full text-sm font-semibold tracking-wide uppercase">
              New Collection 2026
            </p>

            <div>
              <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight">
                Discover
                <span className="text-red-500"> Fashion </span>
                For Everyone
              </h1>
              <p className="text-gray-600 py-2 text-lg max-w-md md:max-w-2xl">
                Explore the latest trends in men's, women's and kids' fashion
                with premium quality, modern styles and unbeatable comfort.
              </p>
            </div>

            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white font-medium shadow-md hover:shadow-xl hover:scale-105 transition duration-300">
              Shop Now →
            </button>
          </div>

          {/* right section */}
          <div className="relative flex justify-center">
            <div className="absolute w-62 h-62 bg-pink-300 rounded-full blur-2xl opacity-30"></div>
            <div className="hidden lg:flex absolute top-16 left-0 bg-white px-4 py-3 rounded-2xl shadow-lg items-center gap-3 z-10">
              <div className="text-2xl">⭐</div>

              <div>
                <p className="font-bold text-gray-800">50K+</p>
                <p className="text-sm text-gray-500">Happy Customers</p>
              </div>
            </div>
            <img
              src={heroImage}
              className="relative w-full max-w-sm lg:max-w-sm"
              alt="hero"
            />


            <div className="hidden lg:flex absolute bottom-20 right-0 bg-white py-3 px-4 rounded-2xl shadow-lg items-center gap-3 z-10">
              <div className="text-2xl">🚚</div>
              <div>
                <p className="font-bold text-gray-800">Free Shipping</p>
                <p className="text-sm text-gray-500">On orders above ₹999</p>
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
