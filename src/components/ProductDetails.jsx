import { useParams, useNavigate } from 'react-router';
import products from '../data/products';
import { useState } from 'react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));
  const [selectedThumb, setSelectedThumb] = useState(0);

  if (!product) return <div className="p-8">Product not found.</div>;

  return (
    <div className="flex flex-col md:flex-row gap-8 p-8 bg-white rounded-lg shadow">
      <div className="flex-1 flex flex-col items-center">
        <img
          src={product.thumbnails[selectedThumb]}
          alt={product.name}
          className="w-full max-w-md h-72 object-cover rounded mb-4"
        />
        <div className="flex gap-2">
          {product.thumbnails.map((thumb, idx) => (
            <img
              key={idx}
              src={thumb}
              alt={`Thumbnail ${idx + 1}`}
              className={`w-16 h-16 object-cover rounded cursor-pointer border-2 ${
                selectedThumb === idx ? 'border-black' : 'border-gray-200'
              }`}
              onClick={() => setSelectedThumb(idx)}
            />
          ))}
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
        <p className="text-gray-700 mb-4">{product.description}</p>
        <div className="mb-2">
          <span className="text-sm text-gray-500">Variants: </span>
          <span className="text-sm">{product.variants.join(', ')}</span>
        </div>
        <p className="text-xl font-semibold mb-4">
          ${product.price.toFixed(2)}
        </p>
        <button
          className={`bg-black text-white py-2 rounded mb-2 ${
            !product.inStock
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-gray-800 transition'
          }`}
          disabled={!product.inStock}
        >
          {product.inStock ? 'Checkout' : 'Out of Stock'}
        </button>
        <button
          className="text-gray-500 underline"
          onClick={() => navigate(-1)}
        >
          Back to Products
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
