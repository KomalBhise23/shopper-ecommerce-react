import all_product from "../Assets/all_product";
import { Link } from "react-router-dom";

const RelatedProducts = ({ product }) => {
  const relatedProducts = all_product
    .filter(
      (item) =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 4);

  return (
    <section className="mt-10">
      {/* Heading */}
      <div className="text-center mb-12">
        <span className="inline-block px-4 py-2 bg-red-100 rounded-full text-red-500 text-sm font-semibold uppercase tracking-wider">
          You May Also Like
        </span>

        <h2 className="mt-4 text-4xl font-extrabold">
          Related
          <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
            {" "}
            Products
          </span>
        </h2>

        <p className="mt-3 text-gray-500">
          Explore similar products picked just for you.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {relatedProducts.map((item) => (
          <Link
            key={item.id}
            to={`/product/${item.id}`}
            className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-72 object-cover object-top group-hover:scale-105 transition duration-500"
              />
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-gray-800 line-clamp-2">
                {item.name}
              </h3>

              <div className="flex gap-3 mt-3">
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
    </section>
  );
};

export default RelatedProducts;