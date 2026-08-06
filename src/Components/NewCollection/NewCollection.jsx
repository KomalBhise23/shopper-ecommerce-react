import new_collections from "../Assets/new_collections";
import { Link } from "react-router-dom";
const NewCollection = () => {
  return (
  <section className="bg-white px-4 md:px-12 lg:px-20 py-10 md:py-12">
      {/* Heading */}
      <div className="text-center mb-8 md:mb-14">
        <span className="inline-block px-4 py-2 bg-pink-100 rounded-full text-pink-600 text-sm font-semibold uppercase tracking-wider">
          Fresh Arrivals
        </span>

        <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">
          New
          <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
            {" "}
            Collections
          </span>
        </h2>

        <p className="mt-3 text-gray-500 text-lg">
          Discover the latest trends curated just for you.
        </p>

        <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-pink-500 mx-auto mt-5 rounded-full"></div>
      </div>

      {/* Collection Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {new_collections.map((item) => (
       
            <Link key={item.id} to={`/product/${item.id}`}
    className="group cursor-pointer"
  >
            
            
            {/* Image */}
            <div className="overflow-hidden rounded-2xl bg-gray-50">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-44 sm:h-56 md:h-64 lg:h-72 object-cover object-top transition duration-500 group-hover:scale-110"
              />
            </div>

            {/* Product Info */}
            <div className="mt-4">
              <h3 className="text-sm md:text-base font-semibold text-gray-800 line-clamp-2">
                {item.name}
              </h3>

             <div className="flex items-center gap-2 mt-1">
                <span className="font-bold text-red-500">
                  ${item.new_price}
                </span>

                <span className="text-gray-400 line-through">
                  ${item.old_price}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center mt-12">
        <button className="px-8 py-3 rounded-full border border-slate-800 text-slate-800 hover:bg-slate-800 hover:text-white transition duration-300">
          View All Collections →
        </button>
      </div>
    </section>
  );
};

export default NewCollection;