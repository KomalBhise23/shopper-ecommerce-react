import { Link } from "react-router-dom";
import all_product from "../Assets/all_product";
const Popular = () => {
const popularProducts =all_product.slice(0,4);
  return (
  <section className="bg-slate-50 px-6 md:px-12 lg:px-20 py-20">
    {/* heading */}
    <div className="text-center mb-12">
      <span className="inline-block px-4 py-2 bg-red-100 rounded-full text-red-500 text-sm font-semibold uppercase tracking-wider">Trending Products</span>
      <h2 className="mt-4 text-4xl md:text-5xl font-extrabold">Popular 
        <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
              {" "}Products</span></h2>
      <p className="mt-3 text-grey-500 text-lg "> Discover the most loved fashion picks of the season.</p>
    </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {popularProducts.map((item)=>(
       <Link key={item.id} to={`/product/${item.id}`}
    className="block bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl"
  >
          <img src={item.image} alt={item.name} className="w-full h-80 object-cover object-top hover:scale-105
transition duration-500"/>
          <div className="p-4">
              <h3 className="font-semibold text-gray-800 line-clamp-2">{item.name}</h3>
            <div className="flex gap-3 mt-3">
              <span className="font-bold text-red-500">${item.new_price}</span>
              <span className="text-grey-400 line-through">${item.old_price}</span>
            </div>
          </div>
        </Link>
      ))}
      </div>
   
   </section>
  )
}

export default Popular