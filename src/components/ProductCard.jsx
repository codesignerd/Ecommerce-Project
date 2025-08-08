import { useState } from 'react';
import { FaCartPlus, FaTimesCircle } from 'react-icons/fa';

const ProductCard = ({ product, onClick }) => {
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [mainImage, setMainImage] = useState(
    product.thumbnails ? product.thumbnails[0] : product.image
  );

  const handleVariantClick = (idx) => {
    setSelectedVariant(idx);
    if (product.thumbnails && product.thumbnails[idx]) {
      setMainImage(product.thumbnails[idx]);
    }
  };

  return (
    <div
      className="bg-white border border-gray-50 rounded-2xl shadow hover:shadow-lg transition flex flex-col cursor-pointer group overflow-clip"
      tabIndex={0}
      style={{ outline: 'none' }}
    >
      <img
        src={mainImage}
        alt={product.name}
        className="aspect-square w-full object-cover rounded-t max-h-56"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
        }}
      />
      <div className="flex-1 flex flex-col px-4 pt-4 pb-2">
        <h2 className="text-2xl font-medium mb-2">{product.name}</h2>
      </div>
      <div className="flex justify-between items-center px-4 py-2">
        <p className="text-black font-semibold text-xl mb-2">
          ${product.price.toFixed(2)}
        </p>
        <div className="flex gap-2 justify-start mb-4 pl-4">
          {product.variants &&
            product.variants.map((variant, idx) => {
              // Check if the variant is a color (basic check for common color names)
              const colorNames = [
                'black',
                'white',
                'red',
                'blue',
                'green',
                'yellow',
                'gold',
                'silver',
                'gray',
                'grey',
                'aluminum',
                'plastic',
              ];
              const isColor = colorNames.includes(variant.toLowerCase());
              const bgColor = isColor
                ? variant.toLowerCase()
                : selectedVariant === idx
                ? 'black'
                : 'gray-100';
              const textColor = isColor
                ? variant.toLowerCase() === 'white'
                  ? 'text-black'
                  : 'text-white'
                : selectedVariant === idx
                ? 'text-white'
                : 'text-black';
              return (
                <button
                  key={variant}
                  className={`w-8 h-8 rounded-md border-2 flex items-center justify-center text-xs font-semibold transition-all duration-150 cursor-pointer ${
                    selectedVariant === idx
                      ? 'border-black'
                      : 'border-gray-300 hover:border-black'
                  } ${
                    isColor
                      ? ''
                      : selectedVariant === idx
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-black'
                  }`}
                  style={
                    isColor
                      ? {
                          backgroundColor: variant.toLowerCase(),
                          color:
                            variant.toLowerCase() === 'white' ? '#000' : '#fff',
                        }
                      : {}
                  }
                  onClick={() => handleVariantClick(idx)}
                  type="button"
                  aria-label={`Select variant ${variant}`}
                >
                  {variant[0].toUpperCase()}
                </button>
              );
            })}
        </div>
      </div>

      <div className="p-4 pt-0">
        {product.inStock ? (
          <button
            className="w-full bg-gray-800 text-white py-2 rounded flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-900 transition shadow"
            onClick={onClick}
          >
            <FaCartPlus /> Add to Cart
          </button>
        ) : (
          <button
            className="w-full bg-gray-200 text-gray-500 py-2 rounded flex items-center justify-center gap-2 cursor-pointer shadow"
            disabled
          >
            <FaTimesCircle /> Out of Stock
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
