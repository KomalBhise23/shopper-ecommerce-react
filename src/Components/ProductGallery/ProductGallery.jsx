import { useState } from "react";

const ProductGallery = ({ product }) => {
  // Temporary: same image repeated
  const images = [
    product.image,
    product.image,
    product.image,
    product.image,
  ];

  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-4">

      {/* Thumbnails */}
      <div className="flex lg:flex-col gap-3 justify-center">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(image)}
            className={`rounded-xl overflow-hidden border-2 transition
              ${
                selectedImage === image
                  ? "border-red-500"
                  : "border-gray-200 hover:border-gray-400"
              }`}
          >
            <img
              src={image}
              alt={`Thumbnail ${index + 1}`}
              className="w-16 h-16 object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm overflow-hidden">
        <img
          src={selectedImage}
          alt={product.name}
          className="w-full h-[320px] md:h-[420px] object-cover object-top transition-all duration-300"
        />
      </div>

    </div>
  );
};

export default ProductGallery;